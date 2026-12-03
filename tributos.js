function tributosMes(d,m){
 const h=d.tributos||{}; const exact=h[m];
 const anterior=Object.keys(h).filter(x=>x<=m).sort().pop();
 const ref=exact?m:anterior; const r=h[ref];
 return {icms:r?.icms??null,pis:r?.pis??null,cofins:r?.cofins??null,ref:ref??null,estimado:!!r&&!exact,fonte:r?.fonte??null};
}
if(typeof module!=='undefined')module.exports={tributosMes};
