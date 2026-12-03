"""Consulta CKAN oficial. Publica somente candidatos Fio B inequivocamente classificados."""
import json, urllib.request, urllib.parse, pathlib, datetime, unicodedata
from decimal import Decimal
ROOT=pathlib.Path(__file__).parent
API='https://dadosabertos.aneel.gov.br/api/3/action/'
def get(action,**args):
 with urllib.request.urlopen(API+action+'?'+urllib.parse.urlencode(args),timeout=45) as r:
  d=json.load(r)
  if not d['success']: raise ValueError('CKAN retornou erro')
  return d['result']
def norm(s):return ' '.join(unicodedata.normalize('NFKD',str(s)).encode('ascii','ignore').decode().lower().split())
def number(s):return Decimal(str(s).replace(',','.'))
def candidate(r,url):
 if norm(r.get('SigNomeAgente')) not in ('coelba','neoenergia coelba'):return
 if any(norm(r.get(k))!=v for k,v in {'DscSubGrupoTarifario':'b1','DscModalidadeTarifaria':'convencional','DscClasseConsumidor':'residencial','DscBaseTarifaria':'tarifa de aplicacao'}.items()):return
 if norm(r.get('DscComponenteTarifario')) not in ('fio b','tusd fio b'):return
 if norm(r.get('DscSubClasseConsumidor')) not in ('residencial','nao se aplica',''):return
 if norm(r.get('DscDetalheConsumidor')) not in ('nao se aplica',''):return
 if norm(r.get('DscPostoTarifario')) not in ('nao se aplica',''):return
 unit=norm(r.get('DscUnidade')); v=number(r['VlrComponenteTarifario'])
 if unit=='r$/mwh':v/=1000
 elif unit!='r$/kwh':return
 if not 0<v<2:return
 a,b=[datetime.date.fromisoformat(r[k][:10]).isoformat() for k in ('DatInicioVigencia','DatFimVigencia')]
 if a>b:return
 return dict(campo='fio',valor=float(v),inicio=a,fim=b,fonte=url,norma=r.get('DscResolucaoHomologatoria'))
def collect():
 resources=get('package_show',id='componentes-tarifarias')['resources']; year=datetime.date.today().year; out=[]
 for r in resources:
  if r.get('format','').upper()!='CSV' or not any(str(y) in r.get('name','') for y in (year,year-1)):continue
  for agent in ('COELBA','Neoenergia Coelba'):
   offset=0
   while True:
    rows=get('datastore_search',resource_id=r['id'],filters=json.dumps({'SigNomeAgente':agent,'DscSubGrupoTarifario':'B1'}),limit=1000,offset=offset)['records']
    for row in rows:
     c=candidate(row,r['url'])
     if c and c not in out:out.append(c)
    if len(rows)<1000:break
    offset+=len(rows)
 if not out:raise ValueError('Fio B: nenhum registro inequívoco; revisar classificação oficial')
 for a in out:
  if any(a['inicio']<=b['fim'] and b['inicio']<=a['fim'] and a['valor']!=b['valor'] for b in out):raise ValueError('Fio B: registros conflitantes')
 return out
if __name__=='__main__':print(json.dumps(collect(),ensure_ascii=False,indent=2))
