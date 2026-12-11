import bcrypt from 'bcryptjs';import {prisma} from '@/lib/db';import {session,bad} from '@/lib/auth';
export async function POST(req){const s=await session();if(s?.role!=='ADMIN')return bad('Admins only',403);
 const {name,email,password}=await req.json();if(!name||!email||String(password||'').length<6)return bad('Name, email and a 6+ character password are required');
 try{await prisma.user.create({data:{name,email:email.toLowerCase(),passwordHash:bcrypt.hashSync(password,10)}})}catch{return bad('That email is already in use')}
 return Response.json({ok:true})}
export async function PATCH(req){const s=await session();if(s?.role!=='ADMIN')return bad('Admins only',403);
 const {id,isActive}=await req.json();if(id===s.id)return bad('You cannot disable yourself');
 await prisma.user.update({where:{id},data:{isActive}});return Response.json({ok:true})}
