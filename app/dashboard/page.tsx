'use client'
import {useState} from 'react'
import data from '../months.json'
import Chart from '../Chart'
const fmt=(n:number)=>n.toLocaleString('en-US')
const years=['2022','2023','2024']
function Switch({items,value,set}:{items:string[],value:string,set:(v:string)=>void}){
 return <div className="inline-flex bg-slate-100 p-1 rounded-xl">{items.map(i=><button key={i} aria-pressed={value===i} onClick={()=>set(i)}>{i}</button>)}</div>
}
function Metric({label,value}:{label:string,value:string}){
 return <article><p className="text-slate-500 text-sm">{label}</p><strong className="block text-3xl tracking-tight mt-2">{value}</strong></article>
}
export default function Dashboard(){
 const [year,setYear]=useState('2024'),[view,setView]=useState('Bar'),[min,setMin]=useState('')
 const rows=Object.entries(data).filter(([date,n])=>date.startsWith(year)&&n>=Number(min)).map(([date,units])=>({month:new Date(date+'-01T12:00Z').toLocaleString('en-US',{month:'short',timeZone:'UTC'}),units}))
 const total=rows.reduce((s,r)=>s+r.units,0)
 const best=[...rows].sort((a,b)=>b.units-a.units)[0]
 return <><header className="bg-[#103640] text-white"><div className="max-w-6xl mx-auto p-6 flex items-center justify-between"><b className="text-xl"><span className="text-teal-300">◩</span> Ledger</b><span className="text-sm text-teal-100">Consumer goods / Sales</span></div></header>
 <main className="max-w-6xl mx-auto p-5 md:p-8 space-y-5">
 <div className="flex flex-wrap gap-4 justify-between items-center"><h1 className="text-3xl font-bold tracking-tight">Sales overview</h1><Switch items={years} value={year} set={setYear}/></div>
 <div className="grid sm:grid-cols-3 gap-4" aria-live="polite"><Metric label="Units sold" value={fmt(total)}/><Metric label="Monthly average" value={rows.length?fmt(Math.round(total/rows.length)):'—'}/><Metric label="Peak month" value={best?best.month+' · '+fmt(best.units):'—'}/></div>
 <section><div className="flex flex-wrap items-center justify-between gap-4 mb-5"><div><h2 className="font-bold text-xl">Monthly volume</h2><p className="text-sm text-slate-500">{rows.length} of 12 months in {year}</p></div>
 <label className="text-sm sm:ml-auto">Minimum units <input className="border rounded-lg p-2 w-28" type="number" min="0" value={min} placeholder="0" onChange={e=>setMin(e.target.value)}/></label>
 <Switch items={['Bar','Line']} value={view} set={setView}/></div>
 <Chart rows={rows} line={view==='Line'}/>
 <details className="mt-6 border-t pt-4"><summary className="cursor-pointer font-semibold">View monthly figures</summary><table className="w-full mt-3"><thead><tr><th className="text-left">Month</th><th className="text-right">Units sold</th></tr></thead><tbody>{rows.map(r=><tr key={r.month} className="border-t"><td className="py-2">{r.month}</td><td className="text-right">{fmt(r.units)}</td></tr>)}</tbody></table></details></section>
 <footer className="text-sm text-slate-600">Sample data from <a className="underline" href="https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024">Beata Faron · FMCG Daily Sales, Kaggle</a>. Totals reflect the selected months.</footer></main></>
}
