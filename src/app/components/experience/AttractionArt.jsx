export function AttractionArt({ type = 'touch', color = '#6195ff' }) {
  return <svg viewBox="0 0 400 280" fill="none" aria-hidden="true" className="ft-attraction-art">
    <ellipse cx="200" cy="237" rx="130" ry="20" fill="#02070e" opacity=".5"/>
    <path d="M65 219 200 157 340 221 204 273Z" fill="#18283e"/>
    <path d="m65 219 139 45 136-43" stroke={color} strokeOpacity=".3"/>
    {type === 'maze' ? <>
      <path d="M114 213V69l118-33 73 39v144l-27 13V91l-49-26-86 25v134Z" fill="#253a50"/>
      <path d="M143 221V90l86-25 49 26v140" stroke={color} strokeWidth="5"/>
      <path d="m151 103 116 107M151 210l116-105M153 146l112 29" stroke={color} strokeWidth="2"/>
      <circle cx="153" cy="104" r="6" fill={color}/><circle cx="268" cy="211" r="6" fill={color}/>
    </> : type === 'basket' ? <>
      <path d="m110 214 112-46 71 36-112 49Z" fill="#34435a"/>
      <path d="M256 199V63" stroke="#75829a" strokeWidth="10"/>
      <path d="m206 61 70-18 23 13v64l-70 18-23-13Z" fill="#53657e"/>
      <path d="m207 61 70-18v64l-70 18Z" fill="#c8d6e8"/>
      <path d="m231 75 23-6v20l-23 6Z" stroke="#fc8259" strokeWidth="3"/>
      <ellipse cx="226" cy="111" rx="26" ry="9" stroke={color} strokeWidth="5"/>
      <path d="m204 115 8 27h28l9-27m-35 0 4 27m10-27-1 27m13-27-7 27" stroke="#dce5ee" strokeWidth="2"/>
      <circle cx="162" cy="177" r="28" fill={color}/><path d="M134 178h56m-28-28c-24 17-24 40 0 56m0-56c24 17 24 40 0 56" stroke="#8d4d22" strokeWidth="2"/>
    </> : type === 'door' ? <>
      <path d="M132 227V55l104-27 49 31v170l-32 9V77l-18-11-75 21v148Z" fill="#344256"/>
      <path d="M161 233V86l73-20v149Z" fill="#111c2b" stroke={color} strokeWidth="3"/>
      <path d="m171 99 52-14v113l-52 15Z" fill="#24354a"/>
      <circle cx="210" cy="154" r="5" fill={color}/><path d="M126 239h163" stroke={color} strokeWidth="3"/>
      <path d="m201 43 12-4m-22 7-12 3" stroke={color} strokeWidth="4"/>
    </> : type === 'blocks' ? <>
      <path d="m102 176 66-30 67 32-66 31Z" fill={color}/><path d="m102 176 67 33v44l-67-34Z" fill={color} opacity=".65"/><path d="m169 209 66-31v43l-66 32Z" fill={color} opacity=".35"/>
      <path d="m195 130 54-25 56 28-55 25Z" fill="#75a5f2"/><path d="m195 130 55 28v75l-55-28Z" fill="#3e67ac"/><path d="m250 158 55-25v74l-55 26Z" fill="#2b4d8b"/>
      <circle cx="170" cy="111" r="38" fill="#f49582"/><path d="M134 108c17 19 39 24 70 12" stroke="#b64d48" strokeWidth="2"/>
      <path d="m247 95 17-40 33 35Z" fill="#eacb6b"/>
    </> : type === 'tag' ? <>
      <path d="m116 115 31-39 30 7 25-13 28 18 25-7 33 36-25 39-18-10v76l-68 20-36-25v-77l-14 12Z" fill="#283c5a"/>
      <path d="m147 77 31 41 26-7 26-23m-52 30v123m-31-101 30 16 67-19" stroke={color} strokeWidth="5"/>
      <path d="m191 142 35-10v55l-35 10Z" fill="#13283c" stroke={color} strokeWidth="2"/>
      <circle cx="208" cy="160" r="10" fill={color}/>
      <path d="m261 166 38-11 20 15-35 14-6 37-20-9 6-34-16-5Z" fill="#6b89ad"/>
      <path d="m298 155 23-7" stroke={color} strokeWidth="6"/>
    </> : type === 'cinema' ? <>
      {[0,1,2].map(n=><g key={n} transform={`translate(${n*66} ${n*-13})`}><path d="M99 161v-51q0-17 18-20l25-4q20-3 20 18v61l-33 18Z" fill={color}/><path d="m94 171 36-12 40 19-36 15Z" fill={color}/><path d="m94 171 40 22v39l-40-22Z" fill={color} opacity=".6"/><path d="m134 193 36-15v35l-36 19Z" fill={color} opacity=".3"/></g>)}
    </> : <>
      <path d="M115 215V69l122-28 54 30v144l-122 32Z" fill="#253b58"/>
      <path d="M115 69 237 41v172l-122 34Z" fill="#304967"/>
      <path d="M126 80 227 56v130l-101 24Z" fill="#0f1d30"/>
      {Array.from({length:9},(_,i)=><rect key={i} x={139+(i%3)*28} y={85+Math.floor(i/3)*35} width="17" height="22" rx={type==='target'?11:3} fill={i%3===1?'#d8e6ff':color} opacity={i%2?.9:.4} transform="skewY(-13) translate(0 35)"/>)}
      <path d="m131 226 78-19" stroke={color} strokeWidth="3"/>
    </>}
    <path d="m64 95 9-5m251 57 10-5M92 68v10m0-5h10" stroke={color} strokeWidth="2" opacity=".5"/>
  </svg>;
}
export function ArcadeWorld() {
 return <svg viewBox="0 0 680 610" fill="none" aria-hidden="true" className="ft-world">
  <defs><linearGradient id="ft-island" x1="100" y1="300" x2="600" y2="570" gradientUnits="userSpaceOnUse"><stop stopColor="#405d91"/><stop offset="1" stopColor="#101d39"/></linearGradient><radialGradient id="ft-spot"><stop stopColor="#3869dc" stopOpacity=".5"/><stop offset="1" stopColor="#3869dc" stopOpacity="0"/></radialGradient></defs>
  <circle cx="340" cy="320" r="280" fill="url(#ft-spot)"/>
  <ellipse cx="341" cy="516" rx="253" ry="50" fill="#030812" opacity=".6"/>
  <path d="m65 373 277-157 280 162v41L345 579 65 414Z" fill="#111d35"/>
  <path d="m65 373 277-157 280 162-277 159Z" fill="url(#ft-island)" stroke="#5b7caf" strokeWidth="1.5"/>
  {Array.from({length:8},(_,i)=><g key={i} stroke="#81a4da" strokeOpacity=".13"><path d={`M${100+i*34} ${353-i*19}l277 161`}/><path d={`M${100+i*34} ${393+i*20}l277-159`}/></g>)}
  <path d="m72 399 273 158 269-154" stroke="#ffbc44" strokeWidth="3"/>
  <g className="ft-world-portal">
   <path d="M361 345V150q0-64 58-80l39-10q60-15 60 50v151l-34 21V121q0-31-28-23l-36 10q-24 7-24 38v179Z" fill="#3854aa"/>
   <path d="M378 334V150q0-48 43-60l37-10q43-10 43 35v155" stroke="#84b7ff" strokeWidth="6"/>
   <path d="m403 150 73 89m-73 61 73-157m-73 68 73-2" stroke="#89bcff" strokeWidth="2"/>
   <circle cx="404" cy="150" r="5" fill="#fff"/><circle cx="476" cy="239" r="5" fill="#fff"/>
  </g>
  <g className="ft-world-cabinet">
   <path d="m151 356 15-89-6-81 83-29 49 28v87l20 55-5 77-89 29-67-38Z" fill="#e9a52b"/>
   <path d="m243 157 49 28v87l20 55-5 77-64-36 8-69-18-41Z" fill="#9d5b17"/>
   <path d="m168 193 70-24-4 78-64 23Z" fill="#10213d"/>
   <path d="m178 200 48-16-3 51-44 16Z" fill="#203c70"/>
   <path d="m190 221 8-18 8 12 10-7" stroke="#b2d9ff" strokeWidth="3"/>
   <path d="m166 267 68-20 17 52-77 25-23-15Z" fill="#ffd271"/>
   <ellipse cx="195" cy="296" rx="8" ry="4" fill="#1a2947"/><path d="M195 296v-15" stroke="#1a2947" strokeWidth="4"/><circle cx="195" cy="278" r="6" fill="#ff7372"/>
   <ellipse cx="223" cy="290" rx="5" ry="3" fill="#487bef"/><ellipse cx="235" cy="286" rx="5" ry="3" fill="#f8756e"/>
   <path d="m172 344 49-16v48l-49 16Z" fill="#af741d"/>
   <path d="m186 357 19-6" stroke="#ffe9b6" strokeWidth="3"/>
  </g>
  <g>
   <path d="m378 433 91-53 66 37-90 54Z" fill="#467bbd" stroke="#8ab5ee"/>
   <path d="m385 433 60 33 81-49m-111-1 62 33m-54-54 60 34" stroke="#b9d7f9" strokeWidth="1.5"/>
   <path d="M510 398V258" stroke="#97adc8" strokeWidth="8"/>
   <path d="m470 252 59-15 20 12v54l-60 16-19-12Z" fill="#c6d7ed"/>
   <path d="m470 252 59-15v54l-59 16Z" fill="#e7eff9"/>
   <path d="m488 265 22-6v19l-22 6Z" stroke="#fd9a52" strokeWidth="3"/>
   <ellipse cx="484" cy="306" rx="23" ry="8" stroke="#ffbd59" strokeWidth="5"/>
   <path d="m464 310 7 23h26l7-23m-29 0 4 23m9-23-1 23m10-23-5 23" stroke="#d8e6f5" strokeWidth="1.5"/>
   <circle cx="435" cy="391" r="19" fill="#ffb253"/><path d="M416 392h38m-19-20c-15 13-15 27 0 38m0-38c15 13 15 27 0 38" stroke="#aa642b" strokeWidth="1.5"/>
  </g>
  <path d="m279 450 41-24 42 24-41 24Z" fill="#f28583"/><path d="m279 450 42 24v45l-42-24Z" fill="#c45463"/><path d="m321 474 41-24v45l-41 24Z" fill="#7d374c"/>
  <circle cx="302" cy="408" r="25" fill="#88cfc1"/><path d="M279 407c16 15 32 18 46 9" stroke="#438f89" strokeWidth="2"/>
  <g stroke="#ffbf55" strokeWidth="2"><path d="M126 145v17m-8-9h17M559 191v16m-8-8h16M333 86v17m-8-9h16"/></g>
  <circle cx="113" cy="278" r="4" fill="#709dfb"/><circle cx="568" cy="328" r="4" fill="#ffbc55"/>
 </svg>;
}
