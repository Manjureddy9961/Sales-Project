import {SignJWT,jwtVerify} from 'jose';import {cookies} from 'next/headers';
const key=()=>new TextEncoder().encode(process.env.JWT_SECRET||'dev-secret-change-me');
export const sign=u=>new SignJWT({id:u.id,name:u.name,role:u.role}).setProtectedHeader({alg:'HS256'}).setExpirationTime('7d').sign(key());
export const verify=async t=>{try{return (await jwtVerify(t,key())).payload}catch{return null}};
export async function session(){const t=(await cookies()).get('token')?.value;return t?verify(t):null}
export const bad=(m,s=400)=>Response.json({error:m},{status:s});
