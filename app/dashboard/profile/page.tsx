'use client';
import { useEffect, useState } from 'react';
export default function Profile(){const [user,setUser]=useState<any>(null); useEffect(()=>{setUser(JSON.parse(localStorage.getItem('auth_user')||'null'));},[]);
return <div className='card'>{!user?<p>لا يوجد مستخدم مسجّل.</p>:<div><h2 className='font-bold mb-2'>الملف الشخصي</h2><p>الاسم: {user.name||'مستخدم'}</p><p>البريد: {user.email}</p></div>}</div>}
