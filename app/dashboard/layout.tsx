import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
export default function DashboardLayout({children}:{children:React.ReactNode}){return <div className='mx-auto max-w-6xl p-4'><div className='mb-4 flex justify-between'><h1 className='text-2xl font-bold'>لوحة التحكم</h1><Link href='/' className='btn-ghost'>الرئيسية</Link></div><div className='grid md:grid-cols-[250px_1fr] gap-4'><Sidebar/><div>{children}</div></div></div>}
