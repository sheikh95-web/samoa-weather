'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Login(){const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const router=useRouter();
const submit=(e:React.FormEvent)=>{e.preventDefault(); if(!email.includes('@')||password.length<6){setError('تحقق من البريد وكلمة المرور'); return;} localStorage.setItem('auth_user',JSON.stringify({email})); router.push('/dashboard');};
return <main className='mx-auto max-w-md p-4'><form onSubmit={submit} className='card space-y-3'><h1 className='text-xl font-bold'>تسجيل الدخول</h1>{error&&<p className='text-red-300'>{error}</p>}<input className='input' placeholder='البريد الإلكتروني' value={email} onChange={e=>setEmail(e.target.value)}/><input type='password' className='input' placeholder='كلمة المرور' value={password} onChange={e=>setPassword(e.target.value)}/><button className='btn-primary w-full'>دخول</button><Link href='/auth/register' className='text-cyan-300'>إنشاء حساب جديد</Link></form></main>}
