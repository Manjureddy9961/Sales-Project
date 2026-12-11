import {prisma} from '@/lib/db';import {session,bad} from '@/lib/auth';
export const dynamic='force-dynamic';
export async function GET(req){const s=await session();if(s?.role!=='ADMIN')return bad('Admins only',403);
 const q=new URL(req.url).searchParams;const where={};
 if(q.get('action'))where.action=q.get('action');if(q.get('userId'))where.userId=Number(q.get('userId'));
 if(q.get('from')||q.get('to'))where.createdAt={...(q.get('from')&&{gte:new Date(q.get('from'))}),...(q.get('to')&&{lte:new Date(q.get('to')+'T23:59:59')})};
 const t0=new Date();t0.setHours(0,0,0,0);const m0=new Date(t0.getFullYear(),t0.getMonth(),1);
 const [logs,users,today,rowsMonth]=await Promise.all([
  prisma.auditLog.findMany({where,orderBy:{createdAt:'desc'},take:200,include:{user:{select:{name:true}}}}),
  prisma.user.findMany({select:{id:true,name:true,email:true,role:true,isActive:true},orderBy:{id:'asc'}}),
  prisma.auditLog.count({where:{createdAt:{gte:t0}}}),
  prisma.auditLog.aggregate({_sum:{rowsAffected:true},where:{createdAt:{gte:m0},action:{in:['CREATE','CSV_UPLOAD']}}})]);
 return Response.json({logs,users,summary:{today,activeEmployees:users.filter(u=>u.isActive&&u.role==='EMPLOYEE').length,rowsMonth:rowsMonth._sum.rowsAffected||0}})}
