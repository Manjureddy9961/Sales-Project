import {session} from '@/lib/auth';
export const dynamic='force-dynamic';
export async function GET(){const s=await session();return Response.json({user:s?{name:s.name,role:s.role}:null})}
