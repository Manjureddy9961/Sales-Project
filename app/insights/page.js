'use client';
import {useState} from 'react';import {Bars,HBars,Stacked,Donut,useStats,Range,Loading} from '@/components/Charts';
export default function Insights(){
 const [days,setDays]=useState(180),s=useStats(days);
 return(<div className="space-y-6"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl sm:text-3xl font-bold">Insights</h1><Range v={days} set={setDays}/></div>
 {!s?<Loading/>:<div className="grid lg:grid-cols-2 gap-4">
  <div className="card"><h2 className="font-semibold mb-3">Sales by product</h2><Bars data={s.products}/></div>
  <div className="card"><h2 className="font-semibold mb-3">Sales by region</h2><Donut data={s.regions}/></div>
  <div className="card"><h2 className="font-semibold mb-3">Top employees</h2><HBars data={s.employees}/></div>
  <div className="card"><h2 className="font-semibold mb-3">Region by month</h2><Stacked data={s.regionMonth} keys={s.regionNames}/></div></div>}</div>)}
