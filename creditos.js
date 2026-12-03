function projetarCreditos(lotes, consumo, inicio, meses=12){
 if(!Number.isFinite(consumo)||consumo<0||!/^\d{4}-(0[1-9]|1[0-2])$/.test(inicio)||!Number.isInteger(meses)||meses<1||meses>120)throw Error('Dados inválidos');
 const l=lotes.map(x=>{if(!Number.isFinite(x.kwh)||x.kwh<0||!/^\d{4}-(0[1-9]|1[0-2])$/.test(x.expira))throw Error('Lote inválido');return {...x,kwh:Math.round(x.kwh*100)}}).sort((a,b)=>a.expira.localeCompare(b.expira));
 const [y,m]=inicio.split('-').map(Number),out=[];for(let i=0;i<meses;i++){const d=new Date(Date.UTC(y,m-1+i,1)),mes=d.toISOString().slice(0,7);let vencido=0,usado=0,resta=Math.round(consumo*100);for(const x of l){if(x.expira<=mes){vencido+=x.kwh;x.kwh=0;continue}const n=Math.min(resta,x.kwh);x.kwh-=n;resta-=n;usado+=n}out.push({mes,usado:usado/100,vencido:vencido/100,saldo:l.reduce((s,x)=>s+x.kwh,0)/100})}return out;
}
if(typeof module!=='undefined')module.exports={projetarCreditos};
