import Link from 'next/link';
export default function Navbar() {
  return <header className='border-b border-slate-800 bg-slate-900/60'>
    <nav className='mx-auto max-w-6xl flex items-center justify-between p-4'>
      <Link href='/' className='text-xl font-bold text-cyan-300'>طقس سموعة</Link>
      <div className='flex gap-2'>
        <Link href='/auth/login' className='btn-ghost'>تسجيل الدخول</Link>
        <Link href='/dashboard' className='btn-primary'>لوحة التحكم</Link>
      </div>
    </nav></header>;
}
