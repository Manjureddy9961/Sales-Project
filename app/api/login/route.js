import bcrypt from 'bcryptjs';import {prisma} from '@/lib/db';import {sign,bad} from '@/lib/auth';
export async function POST(req){
 const {email,password,admin}=await req.json();
 const u=await prisma.user.findUnique({where:{email:String(email||'').toLowerCase()}});
 if(!u||!u.isActive||!bcrypt.compareSync(String(password||''),u.passwordHash)||(admin?u.role!=='ADMIN':u.role==='ADMIN'))return bad('Wrong email or password',401);
 const res=Response.json({role:u.role});
 res.headers.append('Set-Cookie',`token=${await sign(u)}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax${process.env.NODE_ENV==='production'?'; Secure':''}`);
 return res;}
