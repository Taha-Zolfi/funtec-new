'use client';

import Link from 'next/link';
export default function ErrorBoundary({reset}) {
 return <main id="main-content" style={{maxWidth:650,margin:'12vh auto',padding:30,textAlign:'center',lineHeight:2}}><h1>Something went wrong · مشکلی پیش آمد</h1><p>Please try again. لطفاً دوباره تلاش کنید.</p><button onClick={reset} style={{background:'#ffc35b',color:'#111b2b',padding:'12px 24px',borderRadius:8,margin:15}}>Try again · تلاش دوباره</button><Link href="/">Home · خانه</Link></main>;
}
