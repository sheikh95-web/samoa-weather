import { NextRequest, NextResponse } from 'next/server';
export async function GET(req: NextRequest){
  const lat=req.nextUrl.searchParams.get('lat'); const lon=req.nextUrl.searchParams.get('lon');
  if(!lat||!lon) return NextResponse.json({error:'missing coordinates'},{status:400});
  const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,cloud_cover,precipitation&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min&timezone=auto`;
  const r=await fetch(url,{next:{revalidate:300}}); if(!r.ok) return NextResponse.json({error:'upstream failed'},{status:502});
  return NextResponse.json(await r.json());
}
