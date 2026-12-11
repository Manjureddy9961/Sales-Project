'use client';
import {useEffect,useState} from 'react';import {motion} from 'framer-motion';
import {C,Count,Trend,Donut,Bars,Range,Loading,inr} from '@/components/Charts';
const Pill=({opts,v,set,id})=><div className="flex rounded-full bg-ink/10 p-1 text-sm">{opts.map(([k,l])=>
 <button key={k} onClick={()=>set(k)} className="relative px-4 py-1.5 font-medium">
  {v===k&&<motion.span layoutId={id} className="absolute inset-0 rounded-full bg-ink" transition={{type:'spring',stiffness:400,damping:32}}/>}
  <span className={`relative ${v===k?'text-white':''}`}>{l}</span></button>)}</div>;
export default function Dashboard(){
 const [days,setDays]=useState(180),[mode,setMode]=useState('monthly'),[scope,setScope]=useState('company'),[me,setMe]=useState(null),[s,setS]=useState(null);
 useEffect(()=>{fetch('/api/me').then(r=>r.json()).then(d=>setMe(d.user))},[]);
 useEffect(()=>{setS(null);fetch(`/api/stats?days=${days}&scope=${scope==='me'?'me':'company'}`).then(r=>r.json()).then(setS)},[days,scope]);
 const mine=scope==='me';
 const exp=()=>{const rows=['date,sales',...s.daily.map(d=>`${d.date},${d.value}`)].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows],{type:'text/csv'}));a.download='daily-sales.csv';a.click()};
 const cards=s&&!s.error?[['Total sales',<Count prefix="₹" value={s.total}/>,''],['Orders',<Count value={s.orders}/>,''],['Average order',<Count prefix="₹" value={s.aov}/>,''],
  mine?['My share of company',<Count value={s.share} decimals={1} suffix="%"/>,s.rank?`Rank #${s.rank} of ${s.teamSize}`:'']:['Month on month',<Count value={s.growth} decimals={1} suffix="%"/>,'']]:[];
 return(<div className="space-y-6">
 <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl sm:text-3xl font-bold">{mine?`My sales, ${me?.name}`:'Company sales'}</h1>
  <p className="text-ink/60">{mine?'Your own entries, compared with the whole team.':'Live from the database. Updates as soon as the team adds data.'}</p></div>
  <div className="flex flex-wrap items-center gap-2">{me&&<Pill id="scope" v={scope} set={setScope} opts={[['company','Company'],['me','My sales']]}/>}<Range v={days} set={setDays}/>{s&&!s.error&&<button onClick={exp} className="btn2">Export CSV</button>}</div></div>
 {!s?<Loading/>:s.error?<p className="card text-rust">{s.error}</p>:s.orders===0?<p className="card">No sales in this period yet. Add some from the Add sales page.</p>:<>
 <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">{cards.map(([l,v,sub],i)=>
  <motion.div key={l+scope} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.07}} whileHover={{y:-4}} className="card !p-4 border-l-4 cursor-default" style={{borderLeftColor:C[i]}}>
   <p className="text-sm text-ink/60">{l}</p><p className="text-xl sm:text-3xl font-bold mt-1 break-words">{v}</p>{sub&&<p className="text-sm text-teal font-medium mt-1">{sub}</p>}</motion.div>)}</section>
 <section className="grid lg:grid-cols-3 gap-4">
  <div className="card lg:col-span-2"><div className="flex items-center justify-between mb-3"><h2 className="font-semibold">Sales trend</h2><Pill id="mode" v={mode} set={setMode} opts={[['daily','Daily'],['monthly','Monthly']]}/></div>
   <Trend data={s[mode]} x={mode==='daily'?'date':'month'}/></div>
  <div className="card"><h2 className="font-semibold mb-3">Category share</h2><Donut data={s.categories}/></div></section>
 <section className="grid lg:grid-cols-2 gap-4">
  <div className="card"><h2 className="font-semibold mb-4">Top products</h2>{s.products.slice(0,5).map((p,i)=><div key={p.name} className="mb-4">
   <div className="flex justify-between text-sm mb-1"><span>{p.name}</span><span className="font-semibold">{inr(p.value)}</span></div>
   <div className="h-2.5 rounded-full bg-ink/10 overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${p.value/s.products[0].value*100}%`}} transition={{duration:.9,delay:i*.08}} className="h-full rounded-full" style={{background:C[i%6]}}/></div></div>)}</div>
  <div className="card"><h2 className="font-semibold mb-3">Sales by region</h2><Bars data={s.regions}/></div></section></>}</div>)}