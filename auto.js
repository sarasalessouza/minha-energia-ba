const transicao={2023:.15,2024:.30,2025:.45,2026:.60,2027:.75,2028:.90};
function tarifaMes(d,m,chave){const a=(d.tarifas||[]).filter(r=>r.campo===chave&&r.inicio<=m+'-01'&&r.fim>=m+'-31'.replace('31',String(new Date(+m.slice(0,4),+m.slice(5),0).getDate())));return a.length&&a.every(r=>r.valor===a[0].valor)?a[0].valor:null}
function fioGD(k,m,fio){return fio==null||transicao[m.slice(0,4)]==null?null:k*fio*transicao[m.slice(0,4)]}
if(typeof module!=='undefined')module.exports={tarifaMes,fioGD};
function cosipFaixa(k){return k<=60?0:k<=80?.0144:k<=100?.0204:k<=200?null:k<=300?.0803:k<=450?.1058:k<=650?.1664:k<=1000?.2286:k<=2000?.4159:.44}
if(typeof module!=='undefined')module.exports.cosipFaixa=cosipFaixa;
