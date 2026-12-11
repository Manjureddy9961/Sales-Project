'use client';
import {useEffect,useState,useCallback} from 'react';import {Count} from '@/components/Charts';
const J=v=>v?Object.entries(v).map(([k,x])=>`${k}: ${typeof x==='object'?JSON.stringify(x):x}`).join(', '):'';
export default function Admin(){
 const [d,setD]=useState(null),[fl,setFl]=useState({action:'',userId:'',from:'',to:''}),[msg,setMsg]=useState('');
 const load=useCallback(()=>{const q=new URLSearchParams(Object.entries(fl).filter(([,v])=>v));fetch('/api/audit?'+q).then(r=>r.json()).then(setD)},[fl]);useEffect(()=>{load()},[load]);
 async function add(e){e.preventDefault();const f=new FormData(e.target);
  const res=await fetch('/api/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(f))});const j=await res.json();setMsg(res.ok?'Employee added':j.error);if(res.ok){e.target.reset();load()}}
 async function toggle(u){const res=await fetch('/api/users',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:u.id,isActive:!u.isActive})});if(!res.ok)setMsg((await res.json()).error);load()}
 const set=k=>e=>setFl({...fl,[k]:e.target.value});
 if(!d)return <div className="card animate-pulse h-64 bg-ink/5"/>;if(d.error)return <p className="card text-rust">{d.error}</p>;
 return(<div className="space-y-6"><h1 className="text-2xl sm:text-3xl font-bold">Admin portal</h1>{msg&&<div role="status" className="rounded-lg bg-ink text-white px-4 py-2">{msg}</div>}
 <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">{[['Updates today',d.summary.today],['Active employees',d.summary.activeEmployees],['Rows added this month',d.summary.rowsMonth]].map(([l,v])=>
  <div key={l} className="card !p-4"><p className="text-sm text-ink/60">{l}</p><p className="text-3xl font-bold"><Count value={v}/></p></div>)}</section>
 <section className="card"><h2 className="font-semibold mb-3">Audit log: who changed what</h2>
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
   <select className="in" value={fl.userId} onChange={set('userId')} aria-label="Employee"><option value="">All employees</option>{d.users.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select>
   <select className="in" value={fl.action} onChange={set('action')} aria-label="Action"><option value="">All actions</option>{['CREATE','UPDATE','DELETE','CSV_UPLOAD'].map(a=><option key={a}>{a}</option>)}</select>
   <input type="date" className="in" value={fl.from} onChange={set('from')} aria-label="From"/><input type="date" className="in" value={fl.to} onChange={set('to')} aria-label="To"/></div>
  <div className="overflow-x-auto"><table className="w-full"><thead><tr>{['When','Who','Action','Rows','Old value','New value'].map(h=><th key={h} className="th">{h}</th>)}</tr></thead>
  <tbody>{d.logs.map(l=><tr key={l.id} className="border-t border-ink/10 align-top"><td className="td">{new Date(l.createdAt).toLocaleString()}</td><td className="td font-medium">{l.user.name}</td>
   <td className="td"><span className={`rounded px-2 py-0.5 text-xs font-semibold text-white ${{CREATE:'bg-teal',UPDATE:'bg-saffron !text-ink',DELETE:'bg-rust',CSV_UPLOAD:'bg-plum'}[l.action]}`}>{l.action}</span></td>
   <td className="td">{l.rowsAffected}</td><td className="td max-w-xs !whitespace-normal text-ink/70">{J(l.oldValue)}</td><td className="td max-w-xs !whitespace-normal">{J(l.newValue)}</td></tr>)}
  {!d.logs.length&&<tr><td className="td" colSpan={6}>No activity matches these filters.</td></tr>}</tbody></table></div></section>
 <section className="grid lg:grid-cols-2 gap-4">
  <form onSubmit={add} className="card space-y-3"><h2 className="font-semibold">Add employee</h2><input name="name" required placeholder="Name" className="in"/><input name="email" type="email" required placeholder="Email" className="in"/><input name="password" type="password" required minLength={6} placeholder="Password (6+ characters)" className="in"/><button className="btn w-full">Add employee</button></form>
  <div className="card"><h2 className="font-semibold mb-3">Team</h2><ul className="divide-y divide-ink/10">{d.users.map(u=><li key={u.id} className="flex items-center justify-between gap-2 py-2"><div className="min-w-0"><p className="font-medium truncate">{u.name} <span className="text-xs text-ink/50">{u.role}</span></p><p className="text-sm text-ink/60 truncate">{u.email}</p></div>
   {u.role==='EMPLOYEE'&&<button className="btn2 shrink-0" onClick={()=>toggle(u)}>{u.isActive?'Disable':'Enable'}</button>}</li>)}</ul></div></section></div>)}
