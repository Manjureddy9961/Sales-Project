'use client';
import {useState,useRef,useEffect} from 'react';import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';
import {AnimatePresence,motion} from 'framer-motion';import Logo from './Logo';import brand from '@/config/brand';
export default function Nav(){
 const [me,setMe]=useState(null),[menu,setMenu]=useState(false),[hold,setHold]=useState(false),[modal,setModal]=useState(false),[err,setErr]=useState('');
 const t=useRef(),fired=useRef(false),path=usePathname(),r=useRouter();
 useEffect(()=>{fetch('/api/me').then(x=>x.json()).then(d=>setMe(d.user));setMenu(false)},[path]);
 const start=()=>{fired.current=false;setHold(true);t.current=setTimeout(()=>{fired.current=true;setHold(false);setModal(true)},2000)};
 const stop=()=>{clearTimeout(t.current);setHold(false)};
 const click=()=>{if(!fired.current)r.push('/')};
 async function adminLogin(e){e.preventDefault();const f=new FormData(e.target);
  const res=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:f.get('email'),password:f.get('password'),admin:true})});
  if(res.ok){setModal(false);setErr('');r.push('/admin');r.refresh()}else setErr((await res.json().catch(()=>({}))).error||'Could not sign in')}
 async function logout(){await fetch('/api/logout',{method:'POST'});setMe(null);r.push('/login');r.refresh()}
 const links=me?[['/','Dashboard'],['/insights','Insights'],['/entry','Add sales'],...(me.role==='ADMIN'?[['/admin','Admin']]:[])]:[];
 const L=({h,l})=><Link href={h} className={`rounded-lg px-3 py-2 text-sm font-medium transition ${path===h?'bg-white text-ink':'text-white/85 hover:text-white hover:bg-white/15'}`}>{l}</Link>;
 return(<header className="bg-gradient-to-r from-ink via-violet-800 to-teal text-white sticky top-0 z-40 shadow-lg shadow-ink/20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
  <div role="link" tabIndex={0} aria-label={`${brand.name} home`} className="flex items-center gap-3 cursor-pointer select-none touch-none relative"
   onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onClick={click} onContextMenu={e=>e.preventDefault()}>
   <span className="relative"><Logo/>{hold&&<svg className="absolute -inset-1.5 w-[48px] h-[48px] -rotate-90" viewBox="0 0 36 36"><circle className="ring" cx="18" cy="18" r="16" fill="none" stroke="#FBBF24" strokeWidth="2" pathLength="100" strokeDasharray="100"/></svg>}</span>
   <span className="font-bold text-lg">{brand.name}</span></div>
  {me&&<><nav className="hidden md:flex items-center gap-1">{links.map(([h,l])=><L key={h} h={h} l={l}/>)}
   <button onClick={logout} className="ml-2 rounded-lg bg-white/15 px-3 py-2 text-sm hover:bg-white/25">Log out ({me.name})</button></nav>
  <button className="md:hidden p-2 rounded-lg hover:bg-white/10" aria-label="Menu" onClick={()=>setMenu(!menu)}>
   <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d={menu?'M5 5l14 14M19 5L5 19':'M4 7h16M4 12h16M4 17h16'}/></svg></button></>}</div>
 <AnimatePresence>{menu&&me&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="md:hidden overflow-hidden border-t border-white/10">
  <div className="flex flex-col p-3 gap-1">{links.map(([h,l])=><L key={h} h={h} l={l}/>)}
  <button onClick={logout} className="text-left rounded-lg px-3 py-2 text-sm text-white/85">Log out ({me.name})</button></div></motion.nav>}</AnimatePresence>
 <AnimatePresence>{modal&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-ink/70 flex items-center justify-center p-4">
  <motion.form initial={{scale:.95,y:10}} animate={{scale:1,y:0}} onSubmit={adminLogin} className="card w-full max-w-sm space-y-3 text-ink">
   <h2 className="text-xl font-bold">Admin sign in</h2>
   <input name="email" type="email" required placeholder="Email" className="in" autoComplete="username"/>
   <input name="password" type="password" required placeholder="Password" className="in" autoComplete="current-password"/>
   {err&&<p className="text-sm text-rust" role="alert">{err}</p>}
   <div className="flex gap-2"><button className="btn flex-1">Sign in</button><button type="button" className="btn2" onClick={()=>setModal(false)}>Cancel</button></div></motion.form></motion.div>}</AnimatePresence>
 </header>)}