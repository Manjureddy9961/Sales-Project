'use client';
import {useEffect,useState} from 'react';import {inr} from '@/components/Charts';
const empty={date:new Date().toISOString().slice(0,10),product:'',category:'',region:'',quantity:1,amount:''};
const H=['date','product','category','region','quantity','amount'];
export default function Entry(){
 const [rows,setRows]=useState([]),[f,setF]=useState(empty),[edit,setEdit]=useState(null),[msg,setMsg]=useState(''),[csv,setCsv]=useState(null);
 const load=()=>fetch('/api/sales').then(r=>r.json()).then(d=>Array.isArray(d)&&setRows(d));useEffect(()=>{load()},[]);
 const say=m=>{setMsg(m);setTimeout(()=>setMsg(''),4000)};
 async function save(e){e.preventDefault();
  const res=await fetch(edit?`/api/sales/${edit}`:'/api/sales',{method:edit?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(edit?f:{rows:[f]})});
  const d=await res.json();say(res.ok?(edit?'Updated':'Saved'):d.error);if(res.ok){setF(empty);setEdit(null);load()}}
 async function del(id){if(!confirm('Delete this entry?'))return;await fetch(`/api/sales/${id}`,{method:'DELETE'});say('Deleted');load()}
 function pick(e){const file=e.target.files[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{
  const [h,...ls]=rd.result.trim().split(/\r?\n/);const cols=h.split(',').map(x=>x.trim().toLowerCase());
  setCsv(ls.map(l=>{const v=l.split(',');return Object.fromEntries(cols.map((c,i)=>[c,v[i]?.trim()]))}));};rd.readAsText(file)}
 async function upload(){const res=await fetch('/api/sales',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({rows:csv})});const d=await res.json();
  say(res.ok?`${d.added} rows uploaded`:d.error);if(res.ok){setCsv(null);load()}}
 const set=k=>e=>setF({...f,[k]:e.target.value});
 return(<div className="space-y-6"><h1 className="text-2xl sm:text-3xl font-bold">Add sales</h1>
 {msg&&<div role="status" className="rounded-lg bg-teal text-white px-4 py-2">{msg}</div>}
 <div className="grid lg:grid-cols-2 gap-4">
 <form onSubmit={save} className="card grid grid-cols-2 gap-3"><h2 className="col-span-2 font-semibold">{edit?'Edit entry':'Daily entry'}</h2>
  <input type="date" required value={f.date} onChange={set('date')} className="in col-span-2"/>
  {[['product','Product'],['category','Category'],['region','Region']].map(([k,p])=><input key={k} required placeholder={p} value={f[k]} onChange={set(k)} className="in col-span-2 sm:col-span-1 first:col-span-2"/>)}
  <input type="number" min="1" required placeholder="Quantity" value={f.quantity} onChange={set('quantity')} className="in"/>
  <input type="number" min="0" step="0.01" required placeholder="Amount (₹)" value={f.amount} onChange={set('amount')} className="in"/>
  <button className="btn col-span-2">{edit?'Update entry':'Save entry'}</button>{edit&&<button type="button" className="btn2 col-span-2" onClick={()=>{setEdit(null);setF(empty)}}>Cancel edit</button>}</form>
 <div className="card space-y-3"><h2 className="font-semibold">Upload CSV</h2><p className="text-sm text-ink/60">Columns: {H.join(', ')}</p>
  <input type="file" accept=".csv" onChange={pick} className="in"/>
  {csv&&<><p className="text-sm">{csv.length} rows found. Preview:</p><div className="overflow-x-auto"><table className="w-full"><thead><tr>{H.map(h=><th key={h} className="th">{h}</th>)}</tr></thead><tbody>{csv.slice(0,5).map((r,i)=><tr key={i}>{H.map(h=><td key={h} className="td">{r[h]}</td>)}</tr>)}</tbody></table></div>
  <button onClick={upload} className="btn w-full">Upload {csv.length} rows</button></>}</div></div>
 <div className="card"><h2 className="font-semibold mb-3">{'Recent entries'}</h2><div className="overflow-x-auto"><table className="w-full"><thead><tr>{[...H,''].map(h=><th key={h} className="th">{h}</th>)}</tr></thead>
  <tbody>{rows.map(r=><tr key={r.id} className="border-t border-ink/10"><td className="td">{r.date.slice(0,10)}</td><td className="td">{r.product}</td><td className="td">{r.category}</td><td className="td">{r.region}</td><td className="td">{r.quantity}</td><td className="td">{inr(r.amount)}</td>
  <td className="td space-x-2"><button className="btn2" onClick={()=>{setEdit(r.id);setF({...r,date:r.date.slice(0,10)});scrollTo({top:0,behavior:'smooth'})}}>Edit</button><button className="btn2 text-rust" onClick={()=>del(r.id)}>Delete</button></td></tr>)}</tbody></table></div></div></div>)}
