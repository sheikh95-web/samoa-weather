'use client';
import { useEffect, useState } from 'react';
import WeatherCard from '@/components/WeatherCard';
import { getHadramiStar } from '@/lib/hadramiStars';
export default function Dashboard(){
const [data,setData]=useState<any>(null); const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
const now = new Date(); const dayOfYear = Math.ceil((now.getTime()-new Date(now.getFullYear(),0,0).getTime())/86400000);
const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{dateStyle:'full'}).format(now);
const miladi = new Intl.DateTimeFormat('ar-SA',{dateStyle:'full'}).format(now);
useEffect(()=>{if(!navigator.geolocation){setError('المتصفح لا يدعم تحديد الموقع'); return;} setLoading(true); navigator.geolocation.getCurrentPosition(async(p)=>{const r=await fetch(`/api/weather?lat=${p.coords.latitude}&lon=${p.coords.longitude}`);const j=await r.json();setData(j);setLoading(false);},()=>{setError('تعذر الوصول إلى الموقع');setLoading(false);});},[]);
return <div className='space-y-4'>{error && <div className='card border-red-700 text-red-300'>{error}</div>}{loading && <div className='card'>جاري تحميل بيانات الطقس...</div>}<WeatherCard data={data}/><div className='card'><h3 className='font-bold mb-2'>التاريخ والنجوم</h3><p>الميلادي: {miladi}</p><p>الهجري: {hijri}</p><p>النجم الزراعي: {getHadramiStar(dayOfYear)}</p></div></div>
}
