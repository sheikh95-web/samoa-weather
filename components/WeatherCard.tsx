export default function WeatherCard({data}:{data:any}){if(!data)return <div className='card'>لا توجد بيانات بعد.</div>;
return <div className='card space-y-2'><h3 className='text-lg font-bold'>الطقس الحالي</h3><p>درجة الحرارة: {data.current.temperature_2m}°م</p><p>الغيوم: {data.current.cloud_cover}%</p><p>الهطول: {data.current.precipitation} مم</p></div>}
