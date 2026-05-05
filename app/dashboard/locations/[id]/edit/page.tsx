'use client';
import { useParams, useRouter } from 'next/navigation'; import { useEffect, useState } from 'react';
export default function EditLocation(){const {id}=useParams<{id:string}>();const r=useRouter(); const [form,setForm]=useState<any>(null);
useEffect(()=>{const items=JSON.parse(localStorage.getItem('saved_locations')||'[]'); setForm(items.find((x:any)=>x.id===id));},[id]);
if(!form) return <div className='card'>جاري التحميل...</div>;
const save=(e:React.FormEvent)=>{e.preventDefault(); const items=JSON.parse(localStorage.getItem('saved_locations')||'[]'); const idx=items.findIndex((x:any)=>x.id===id); items[idx]=form; localStorage.setItem('saved_locations',JSON.stringify(items)); r.push(`/dashboard/locations/${id}`);};
return <form onSubmit={save} className='card space-y-2'><h2 className='font-bold'>تعديل الموقع</h2><input className='input' value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input className='input' value={form.latitude} onChange={e=>setForm({...form,latitude:Number(e.target.value)})}/><input className='input' value={form.longitude} onChange={e=>setForm({...form,longitude:Number(e.target.value)})}/><textarea className='input' value={form.notes||''} onChange={e=>setForm({...form,notes:e.target.value})}/><button className='btn-primary'>حفظ التعديلات</button></form>}
