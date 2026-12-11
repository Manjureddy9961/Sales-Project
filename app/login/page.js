'use client';
import {useEffect,useState} from 'react';import {useRouter} from 'next/navigation';import {motion} from 'framer-motion';
import Logo from '@/components/Logo';import brand from '@/config/brand';
export default function Login(){
 const r=useRouter(),[err,setErr]=useState(''),[busy,setBusy]=useState(false),[show,setShow]=useState(false);
 useEffect(()=>{fetch('/api/me').then(x=>x.json()).then(d=>d.user&&r.replace(d.user.role==='ADMIN'?'/admin':'/'))},[r]);
 async function go(e){e.preventDefault();setBusy(true);setErr('');const f=new FormData(e.target);
  const res=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:f.get('email'),password:f.get('password')})});
  if(res.ok){r.push('/');r.refresh()}else{setErr((await res.json().catch(()=>({}))).error||'Could not sign in. Try again.');setBusy(false)}}
 return(<div className="grid md:grid-cols-2 max-w-4xl mx-auto mt-2 sm:mt-8 rounded-3xl overflow-hidden shadow-2xl shadow-teal/20 bg-white">
  <div className="relative overflow-hidden p-8 sm:p-10 text-white bg-gradient-to-br from-ink via-violet-700 to-plum flex flex-col justify-between min-h-[240px]">
   <div><h2 className="text-3xl font-bold leading-tight">Track every sale,<br/>every day.</h2><p className="mt-3 text-white/80">{brand.tagline}. Sign in with your employee account to add sales and see your numbers.</p></div>
   <div className="flex items-end gap-2 h-24 mt-8" aria-hidden="true">{[40,70,50,90,60,100].map((h,i)=>
    <motion.div key={i} className="flex-1 rounded-t-lg" style={{background:i%2?'#FBBF24':'rgba(255,255,255,.85)'}} initial={{height:'10%'}} animate={{height:[`${h*.4}%`,`${h}%`,`${h*.6}%`]}} transition={{duration:3,repeat:Infinity,repeatType:'mirror',delay:i*.2}}/>)}</div></div>
  <form onSubmit={go} className="p-8 sm:p-10 space-y-4"><div className="flex items-center gap-3"><Logo size={44}/><div><h1 className="text-2xl font-bold">Welcome back</h1><p className="text-sm text-ink/60">Employee login</p></div></div>
   <label className="block text-sm font-medium">Email<input name="email" type="email" required placeholder="you@company.com" className="in mt-1" autoComplete="off"/></label>
   <label className="block text-sm font-medium">Password<div className="relative mt-1"><input name="password" type={show?'text':'password'} required placeholder="Your password" className="in pr-16" autoComplete="new-password"/>
    <button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-teal">{show?'Hide':'Show'}</button></div></label>
   {err&&<p role="alert" className="rounded-lg bg-rust/10 px-3 py-2 text-sm text-rust">{err}</p>}
   <button disabled={busy} className="btn w-full !py-3 text-base">{busy?'Signing in...':'Sign in'}</button>
   <p className="text-xs text-ink/50">No account? Ask your admin to add you.</p></form></div>)}