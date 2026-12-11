'use client';
import {useEffect,useState} from 'react';import {animate} from 'framer-motion';
import {ResponsiveContainer,AreaChart,Area,BarChart,Bar,PieChart,Pie,Cell,XAxis,YAxis,Tooltip,CartesianGrid,Legend} from 'recharts';
export const C=['#1F7A8C','#F2A93B','#6D4C7D','#C8553D','#5B8E55','#3E5C76'];
export const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
const short=n=>n>=1e7?(n/1e7).toFixed(1)+'Cr':n>=1e5?(n/1e5).toFixed(1)+'L':n>=1e3?(n/1e3).toFixed(0)+'k':n;
const tip={formatter:v=>inr(v),contentStyle:{borderRadius:10,border:'1px solid #10242B22'}};
const Box=({h=280,children})=><div style={{height:h}} className="w-full"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>;
export function Count({value,prefix='',suffix='',decimals=0}){const [v,setV]=useState(0);
 useEffect(()=>{const a=animate(0,value,{duration:1.2,ease:'easeOut',onUpdate:x=>setV(x)});return()=>a.stop()},[value]);
 return <span>{prefix}{v.toLocaleString('en-IN',{maximumFractionDigits:decimals,minimumFractionDigits:decimals})}{suffix}</span>}
export const Trend=({data,x})=><Box><AreaChart data={data}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1F7A8C" stopOpacity={.5}/><stop offset="100%" stopColor="#1F7A8C" stopOpacity={0}/></linearGradient></defs>
 <CartesianGrid strokeDasharray="3 3" stroke="#10242B14"/><XAxis dataKey={x} tick={{fontSize:11}} minTickGap={24}/><YAxis tickFormatter={short} tick={{fontSize:11}} width={44}/><Tooltip {...tip}/>
 <Area type="monotone" dataKey="value" stroke="#1F7A8C" strokeWidth={2.5} fill="url(#g)" animationDuration={1400}/></AreaChart></Box>;
export const Donut=({data})=><Box h={300}><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={3} animationDuration={1200}>{data.map((_,i)=><Cell key={i} fill={C[i%C.length]}/>)}</Pie><Tooltip {...tip}/><Legend/></PieChart></Box>;
export const Bars=({data,k='name'})=><Box><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#10242B14" vertical={false}/><XAxis dataKey={k} tick={{fontSize:11}} interval={0} angle={-20} textAnchor="end" height={60}/><YAxis tickFormatter={short} tick={{fontSize:11}} width={44}/><Tooltip {...tip}/>
 <Bar dataKey="value" radius={[6,6,0,0]} animationDuration={1200}>{data.map((_,i)=><Cell key={i} fill={C[i%C.length]}/>)}</Bar></BarChart></Box>;
export const HBars=({data})=><Box h={260}><BarChart data={data} layout="vertical"><XAxis type="number" tickFormatter={short} tick={{fontSize:11}}/><YAxis type="category" dataKey="name" width={70} tick={{fontSize:12}}/><Tooltip {...tip}/>
 <Bar dataKey="value" fill="#6D4C7D" radius={[0,6,6,0]} animationDuration={1200}/></BarChart></Box>;
export const Stacked=({data,keys})=><Box h={300}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#10242B14" vertical={false}/><XAxis dataKey="month" tick={{fontSize:11}}/><YAxis tickFormatter={short} tick={{fontSize:11}} width={44}/><Tooltip {...tip}/><Legend/>
 {keys.map((k,i)=><Bar key={k} dataKey={k} stackId="a" fill={C[i%C.length]} animationDuration={1200}/>)}</BarChart></Box>;
export function useStats(days){const [d,setD]=useState(null);useEffect(()=>{setD(null);fetch('/api/stats?days='+days).then(r=>r.json()).then(setD)},[days]);return d}
export const Range=({v,set})=><select value={v} onChange={e=>set(Number(e.target.value))} className="in !w-auto" aria-label="Date range"><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option><option value={180}>Last 6 months</option><option value={0}>All time</option></select>;
export const Loading=()=><div className="card animate-pulse h-64 bg-ink/5"/>;
