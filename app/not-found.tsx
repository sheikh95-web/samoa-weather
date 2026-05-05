import Link from 'next/link';
export default function NotFound(){return <main className='mx-auto max-w-xl p-10 text-center'><h1 className='text-4xl font-bold mb-3'>404</h1><p className='mb-4'>الصفحة غير موجودة.</p><Link href='/' className='btn-primary'>العودة للرئيسية</Link></main>}
