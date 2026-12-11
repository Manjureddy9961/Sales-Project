const {PrismaClient}=require('@prisma/client');const bcrypt=require('bcryptjs');const p=new PrismaClient();
const [oldEmail,newEmail,password]=process.argv.slice(2);
if(!oldEmail){console.log('Usage: node prisma/set-user.js <admin@sales.com> <manjunadhareddydevulapalli@gmail.com or -> [6265873339]');process.exit(1)}
(async()=>{const data={};
 if(newEmail&&newEmail!=='-')data.email=newEmail.toLowerCase();
 if(password)data.passwordHash=bcrypt.hashSync(password,10);
 const u=await p.user.update({where:{email:oldEmail.toLowerCase()},data});console.log('Updated',u.email)})()
.catch(e=>console.log('Failed:',e.message)).finally(()=>p.$disconnect());