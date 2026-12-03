const money=x=>Math.round((x+Number.EPSILON)*100)/100;
function calcular(k,min,te,tusd,band,icms,pis,cofins,tip,cosip,extra=0,desconto=0){
 const q=Math.max(k,min), rows=[['Energia TE',q,te,null,null,money(q*te)],['Distribuição TUSD',q,tusd,null,null,money(q*tusd)],['Bandeira',k,band,null,null,band===null?null:money(k*band)]];
 const net=rows.reduce((a,r)=>a+(r[5]??0),0); let taxes=null;
 if([band,icms,pis,cofins].every(x=>x!==null)&&icms<1&&pis+cofins<1){const gross=net/((1-icms)*(1-pis-cofins)); const federal=gross*(1-icms); rows.push(['ICMS',null,null,gross,icms,money(gross*icms)],['PIS',null,null,federal,pis,money(federal*pis)],['COFINS',null,null,federal,cofins,money(federal*cofins)]); taxes=rows.slice(3).reduce((a,r)=>a+r[5],0); }else for(const n of ['ICMS','PIS','COFINS'])rows.push([n,null,null,null,null,null]);
 rows.push(['COSIP',null,null,tip===null?null:tip*1000,cosip,cosip===0?0:tip===null||cosip===null?null:money(tip*1000*cosip)],['Outras cobranças informadas',null,null,null,null,money(extra)],['Descontos informados',null,null,null,null,-money(desconto)]);
 return {rows,q,taxes,total:money(rows.reduce((a,r)=>a+(r[5]??0),0)),partial:rows.some(r=>r[5]===null)};
}
if(typeof module!=='undefined')module.exports={calcular,money};

// GD: valores líquidos de TE/TUSD e bandeira devem vir de apuração específica do regime.
function calcularSolar(k,credito,teLiquida,tusdLiquida,bandLiquida,icms,pis,cofins,tip,cosip,extra=0,desconto=0,tributacaoConfirmada=false){
 const compensado=Math.min(k,credito), saldo=k-compensado;
 const rows=[['Energia TE líquida',null,null,null,null,teLiquida],['Distribuição TUSD líquida (incl. Fio B aplicável)',null,null,null,null,tusdLiquida],['Bandeira líquida',null,null,null,null,bandLiquida]];
 let taxes=null;
 if(tributacaoConfirmada&&[teLiquida,tusdLiquida,bandLiquida,icms,pis,cofins].every(x=>x!==null)&&icms<1&&pis+cofins<1){const net=teLiquida+tusdLiquida+bandLiquida,gross=net/((1-icms)*(1-pis-cofins)),base=gross*(1-icms);rows.push(['ICMS',null,null,gross,icms,money(gross*icms)],['PIS',null,null,base,pis,money(base*pis)],['COFINS',null,null,base,cofins,money(base*cofins)]);taxes=rows.slice(3).reduce((a,r)=>a+r[5],0)}else for(const n of ['ICMS','PIS','COFINS'])rows.push([n,null,null,null,null,null]);
 rows.push(['COSIP',k,null,tip===null?null:tip*1000,cosip,cosip===0?0:tip===null||cosip===null?null:money(tip*1000*cosip)],['Outras cobranças informadas',null,null,null,null,money(extra)],['Descontos informados',null,null,null,null,-money(desconto)]);
 return {rows,q:null,compensado,saldo,taxes,total:money(rows.reduce((a,r)=>a+(r[5]??0),0)),partial:rows.some(r=>r[5]===null)};
}
if(typeof module!=='undefined')module.exports.calcularSolar=calcularSolar;

// Simulação particular: reduz somente TE e TUSD; demais linhas permanecem integrais.
function calcular60(r){
 if(!r)return null;
 const valores=r.rows.map(x=>x[5]);
 const base=valores.slice(0,2).every(Number.isFinite)?money(valores[0]+valores[1]):null;
 const reduzido=base===null?null:money(base*.6);
 const outros=valores.slice(2).every(Number.isFinite)?money(valores.slice(2).reduce((a,b)=>a+b,0)):null;
 return {base,reduzido,outros,total:reduzido===null||outros===null?null:money(reduzido+outros),partial:r.partial||valores.some(x=>!Number.isFinite(x))};
}
if(typeof module!=='undefined')module.exports.calcular60=calcular60;
