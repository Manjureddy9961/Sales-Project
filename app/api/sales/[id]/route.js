import {prisma} from '@/lib/db';import {session,bad} from '@/lib/auth';
async function own(id){const s=await session();if(!s)return[null];const old=await prisma.sale.findUnique({where:{id:Number(id)}});
 return !old||(s.role!=='ADMIN'&&old.createdById!==s.id)?[null]:[s,old]}
export async function PUT(req,{params}){const [s,old]=await own((await params).id);if(!s)return bad('Not allowed',403);
 const b=await req.json();const d={date:new Date(b.date),product:b.product,category:b.category,region:b.region,quantity:parseInt(b.quantity),amount:parseFloat(b.amount)};
 if(isNaN(d.date)||!(d.quantity>0)||isNaN(d.amount))return bad('Invalid values');
 await prisma.sale.update({where:{id:old.id},data:d});
 await prisma.auditLog.create({data:{userId:s.id,action:'UPDATE',rowId:old.id,oldValue:{date:old.date,product:old.product,category:old.category,region:old.region,quantity:old.quantity,amount:old.amount},newValue:d}});
 return Response.json({ok:true})}
export async function DELETE(_,{params}){const [s,old]=await own((await params).id);if(!s)return bad('Not allowed',403);
 await prisma.sale.delete({where:{id:old.id}});
 await prisma.auditLog.create({data:{userId:s.id,action:'DELETE',rowId:old.id,oldValue:{date:old.date,product:old.product,category:old.category,region:old.region,quantity:old.quantity,amount:old.amount}}});
 return Response.json({ok:true})}
