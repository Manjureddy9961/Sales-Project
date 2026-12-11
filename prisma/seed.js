const {PrismaClient}=require('@prisma/client');const bcrypt=require('bcryptjs');const p=new PrismaClient();
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const prods=[['Laptop','Electronics',52000],['Phone','Electronics',24000],['Headphones','Accessories',3200],['Office Chair','Furniture',7800],['Desk','Furniture',11500],['Backpack','Accessories',1800]];
const regions=['North','South','East','West'];
(async()=>{
 await p.auditLog.deleteMany();await p.sale.deleteMany();await p.user.deleteMany();
 const mk=(name,email,pw,role)=>p.user.create({data:{name,email,role,passwordHash:bcrypt.hashSync(pw,10)}});
 await mk('Admin','admin@sales.com','Admin@123','ADMIN');
 const emps=[await mk('Ravi','ravi@sales.com','Emp@123','EMPLOYEE'),await mk('Priya','priya@sales.com','Emp@123','EMPLOYEE')];
 const rows=[];const now=new Date();
 for(let d=180;d>=0;d--){const dt=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()-d));
  for(let i=0;i<3+Math.floor(rnd()*3);i++){const [product,category,price]=prods[Math.floor(rnd()*prods.length)];const quantity=1+Math.floor(rnd()*4);
   rows.push({date:dt,product,category,region:regions[Math.floor(rnd()*4)],quantity,amount:Math.round(price*quantity*(0.9+rnd()*0.2)),createdById:emps[Math.floor(rnd()*2)].id});}}
 await p.sale.createMany({data:rows});console.log('Seeded',rows.length,'sales');
})().finally(()=>p.$disconnect());
