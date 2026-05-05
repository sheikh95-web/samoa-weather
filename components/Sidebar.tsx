import Link from 'next/link';
const links=[['/dashboard','نظرة عامة'],['/dashboard/locations','المواقع المحفوظة'],['/dashboard/profile','الملف الشخصي'],['/dashboard/settings','الإعدادات']];
export default function Sidebar(){return <aside className='card h-fit'><ul className='space-y-2'>{links.map(([href,label])=><li key={href}><Link className='block rounded-lg px-3 py-2 hover:bg-slate-800' href={href}>{label}</Link></li>)}</ul></aside>}
