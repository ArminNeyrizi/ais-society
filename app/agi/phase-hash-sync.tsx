'use client';
import {useEffect} from 'react';
export function PhaseHashSync(){
 useEffect(()=>{
  function expand(hash:string){if(/^#phase-\d{2}$/.test(hash)){const el=document.getElementById(hash.slice(1));if(el instanceof HTMLDetailsElement)el.open=true;}}
  const sync=()=>expand(location.hash);
  const click=(e:MouseEvent)=>{if(e.target instanceof Element){const a=e.target.closest('a[href^="#phase-"]');if(a)expand(a.getAttribute('href')||'');}};
  sync();window.addEventListener('hashchange',sync);document.addEventListener('click',click,true);
  return ()=>{window.removeEventListener('hashchange',sync);document.removeEventListener('click',click,true);};
 },[]);
 return null;
}