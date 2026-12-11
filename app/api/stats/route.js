import {prisma} from '@/lib/db';import {session} from '@/lib/auth';
export const dynamic='force-dynamic';
export async function GET(req){
 const q=new URL(req.url).searchParams,days=Number(q.get('days')||180),mine=q.get('scope')==='me',s=await session();
 if(!s)return Response.json({error:'Login required'},{status:401});
 const from=days?new Date(Date.now()-days*864e5):new Date(0);
 const all=await prisma.sale.findMany({where:{date:{gte:from}},include:{createdBy:{select:{name:true}}},orderBy:{date:'asc'}});
 const rows=mine?all.filter(r=>r.createdById===s.id):all;
 const add=(m,k,v)=>m[k]=(m[k]||0)+v;const daily={},monthly={},prod={},reg={},cat={},emp={},rm={},byId={};
 let total=0,company=0;
 for(const r of all){add(emp,r.createdBy.name,r.amount);add(byId,r.createdById,r.amount);company+=r.amount}
 for(const r of rows){const d=r.date.toISOString().slice(0,10),mo=d.slice(0,7);total+=r.amount;
  add(daily,d,r.amount);add(monthly,mo,r.amount);add(prod,r.product,r.amount);add(reg,r.region,r.amount);add(cat,r.category,r.amount);
  (rm[mo]=rm[mo]||{month:mo})[r.region]=(rm[mo][r.region]||0)+r.amount;}
 const list=(o,k='name')=>Object.entries(o).map(([n,v])=>({[k]:n,value:Math.round(v)}));
 const months=Object.entries(monthly).map(([month,value])=>({month,value:Math.round(value)}));
 const [last,prev]=[months.at(-1),months.at(-2)];
 const order=Object.entries(byId).sort((a,b)=>b[1]-a[1]).map(([id])=>Number(id));
 return Response.json({total:Math.round(total),orders:rows.length,aov:rows.length?Math.round(total/rows.length):0,
  growth:last&&prev&&prev.value?Math.round((last.value-prev.value)/prev.value*1000)/10:0,
  share:company?Math.round(total/company*1000)/10:0,rank:s?order.indexOf(s.id)+1:0,teamSize:order.length,
  daily:Object.entries(daily).map(([date,value])=>({date,value:Math.round(value)})),monthly:months,
  products:list(prod).sort((a,b)=>b.value-a.value),regions:list(reg),categories:list(cat),
  employees:list(emp).sort((a,b)=>b.value-a.value).slice(0,5),regionMonth:Object.values(rm).map(o=>({...o})),regionNames:Object.keys(reg)});}   