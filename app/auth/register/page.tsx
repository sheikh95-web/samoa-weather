'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
export default function Register(){const r=useRouter();const [name,setName]=useState('');const [email,setEmail]=useState('');const [pass,setPass]=useState('');const [msg,setMsg]=useState('');
const submit=(e:React.FormEvent)=>{e.preventDefault(); if(name.length<3||!email.includes('@')||pass.length<6){setMsg('البيانات غير مكتملة');return;} localStorage.setItem('auth_user',JSON.stringify({name,email})); r.push('/dashboard');};
return <main className='mx-auto max-w-md p-4'><form onSubmit={submit} className='card space-y-3'><h1 className='text-xl font-bold'>إنشاء حساب</h1>{msg&&<p className='text-amber-300'>{msg}</p>}<input className='input' placeholder='الاسم الكامل' value={name} onChange={e=>setName(e.target.value)}/><input className='input' placeholder='البريد الإلكتروني' value={email} onChange={e=>setEmail(e.target.value)}/><input type='password' className='input' placeholder='كلمة المرور' value={pass} onChange={e=>setPass(e.target.value)}/><button className='btn-primary w-full'>إنشاء</button></form></main>}
