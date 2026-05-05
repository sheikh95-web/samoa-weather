'use client';
import Link from 'next/link'; import { useParams, useRouter } from 'next/navigation'; import { useEffect, useState } from 'react';
export default function LocationDetails(){const {id}=useParams<{id:string}>();const [item,setItem]=useState<any>(null);const r=useRouter();
useEffect(()=>{const items=JSON.parse(localStorage.getItem('saved_locations')||'[]'); setItem(items.find((x:any)=>x.id===id));},[id]);
const del=()=>{const items=JSON.parse(localStorage.getItem('saved_locations')||'[]').filter((x:any)=>x.id!==id); localStorage.setItem('saved_locations',JSON.stringify(items)); r.push('/dashboard/locations');};
if(!item) return <div className='card'>لم يتم العثور على الموقع.</div>;
return <div className='card space-y-2'><h2 className='font-bold'>{item.name}</h2><p>الإحداثيات: {item.latitude}, {item.longitude}</p><p>ملاحظات: {item.notes || '—'}</p><div className='flex gap-2'><Link href={`/dashboard/locations/${id}/edit`} className='btn-primary'>تعديل</Link><button onClick={del} className='btn-ghost'>حذف</button></div></div>}
