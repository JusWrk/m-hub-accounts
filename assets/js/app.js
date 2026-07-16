const gbp=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(n);
fetch('data/demo.json').then(r=>r.json()).then(d=>{
 const kpis=[['Turnover',d.totals.turnover],['Expenses',d.totals.expenses],['Taxable profit',d.totals.profit],['CIS suffered',d.totals.cis]];
 document.querySelector('#kpis').innerHTML=kpis.map(([k,v])=>`<article class="card"><span>${k}</span><strong>${gbp(v)}</strong></article>`).join('');
 document.querySelector('#cisRows').innerHTML=d.cis.map(x=>`<tr><td>${x.contractor}</td><td>${gbp(x.gross)}</td><td>${gbp(x.cis)}</td><td>${gbp(x.net)}</td></tr>`).join('');
 const hmrc=[['Gross business income',d.totals.turnover],['Allowable expenses',d.totals.expenses],['Net profit',d.totals.profit],['CIS deductions',d.totals.cis],['Indicative refund',d.totals.refund]];
 document.querySelector('#hmrcRows').innerHTML=hmrc.map(([k,v])=>`<div class="metric-row"><span>${k}</span><strong>${gbp(v)}</strong></div>`).join('');
 const max=Math.max(...d.income.map(x=>x.amount));
 document.querySelector('#incomeBars').innerHTML=d.income.map(x=>`<div><div class="bar-label"><span>${x.source}</span><strong>${gbp(x.amount)}</strong></div><div class="track"><div class="fill" style="width:${(x.amount/max)*100}%"></div></div></div>`).join('');
 document.querySelector('#expenseRows').innerHTML=d.expenses.map(x=>`<div class="metric-row"><span>${x.category}</span><strong>${gbp(x.amount)}</strong></div>`).join('');
});
