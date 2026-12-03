import csv,io,json,urllib.request,datetime,pathlib
BASE='https://dadosabertos.aneel.gov.br/api/3/action/package_show?id='
ROOT=pathlib.Path(__file__).parent

def download(url):
    with urllib.request.urlopen(url,timeout=90) as r:return r.read()
def dataset(name,term):
    resources=json.loads(download(BASE+name))['result']['resources']
    r=next(r for r in resources if r['format'].upper()=='CSV' and term in (r['name']+' '+r['url']).lower())
    raw=download(r['url']); s=raw.decode('utf-8-sig',errors='replace'); return list(csv.DictReader(io.StringIO(s),delimiter=';')),r['url']
def num(x):return float(x.replace(',','.'))
def main():
    p=ROOT/'dados.json'; d=json.loads(p.read_text()); errors=[]
    try:
        rows,url=dataset('bandeiras-tarifarias','acionamento')
        new={}
        for r in rows:
            m=r['DatCompetencia'][:7]; n=r['NomBandeiraAcionada']; v=num(r['VlrAdicionalBandeira']) if r['VlrAdicionalBandeira'].strip() else 0 if 'verde' in n.lower() else None
            # Only green is unambiguous without validating units in the dictionary.
            if 'verde' in n.lower() and v==0:new[m]={'valor':0,'nome':n,'fonte':url}
        if not new:raise ValueError('Nenhuma bandeira verde reconhecida')
        d['bandeiras'].update(new)
    except Exception as e:errors.append(str(e))
    try:
        from coletor import collect
        novos=collect()
        d['tarifas']=[r for r in d['tarifas'] if r['campo']!='fio' or not any(r['inicio']<=n['fim'] and n['inicio']<=r['fim'] for n in novos)]+novos
    except Exception as e:errors.append('Fio B: '+str(e))
    d['ultima_tentativa']=datetime.datetime.now(datetime.timezone.utc).isoformat();d['erros']=errors
    p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
    if errors:print('Pendências: '+'; '.join(errors))
if __name__=='__main__':main()
