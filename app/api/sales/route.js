import {prisma} from '@/lib/db';import {session,bad} from '@/lib/auth';
export const dynamic='force-dynamic';
const clean=r=>{const x={date:new Date(r.date),product:String(r.product||'').trim(),category:String(r.category||'').trim(),region:String(r.region||'').trim(),quantity:parseInt(r.quantity),amount:parseFloat(r.amount)};
 return x.product&&x.category&&x.region&&!isNaN(x.date)&&x.quantity>0&&x.amount>=0?x:null};
export async function GET(){const s=await session();if(!s)return bad('Login required',401);
 return Response.json(await prisma.sale.findMany({where:s.role==='ADMIN'?{}:{createdById:s.id},orderBy:[{date:'desc'},{id:'desc'}],take:200}))}
export async function POST(req){const s=await session();if(!s)return bad('Login required',401);
 const {rows}=await req.json();const ok=(rows||[]).map(clean);
 if(!ok.length||ok.includes(null))return bad('Some rows are invalid. Check date, product, category, region, quantity and amount.');
 if(ok.length===1){const r=await prisma.sale.create({data:{...ok[0],createdById:s.id}});
  await prisma.auditLog.create({data:{userId:s.id,action:'CREATE',rowId:r.id,newValue:ok[0]}});return Response.json({added:1})}
 await prisma.sale.createMany({data:ok.map(r=>({...r,createdById:s.id}))});
 await prisma.auditLog.create({data:{userId:s.id,action:'CSV_UPLOAD',rowsAffected:ok.length,newValue:{firstRow:ok[0],lastRow:ok.at(-1)}}});
 return Response.json({added:ok.length})}
