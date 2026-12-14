'use client';

import Image from 'next/image';
import { useState } from 'react';
export default function AssetImage({src,alt='',onError,...props}) {
 const [failedSource,setFailedSource]=useState(null);
 const failed=!src||failedSource===src;
 return <Image {...props} src={failed?'/images/experience-placeholder.svg':src} alt={alt}
  {...(!props.fill?{width:props.width||src?.width||640,height:props.height||src?.height||420}:{})}
  onError={event=>{setFailedSource(src);onError?.(event);}}/>;
}
