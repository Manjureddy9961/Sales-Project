import {NextResponse} from 'next/server';import {verify} from '@/lib/auth';
export async function middleware(req){
 const u=await verify(req.cookies.get('token')?.value||'');
 if(!u)return NextResponse.redirect(new URL('/login',req.url));
 if(req.nextUrl.pathname.startsWith('/admin')&&u.role!=='ADMIN')return NextResponse.redirect(new URL('/',req.url));
 return NextResponse.next();}
export const config={matcher:['/((?!login|api|_next|favicon.ico).*)']};