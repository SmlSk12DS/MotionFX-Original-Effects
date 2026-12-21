// @ts-nocheck
export const TAU=2*Math.PI;
export function r(i,k=0){const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
export function col(p,l=60,a=1,d=0){return `hsl(${+p.h+d} 90% ${l}% / ${a})`}
export function box(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
export function dot(c,x,y,s,f){c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,s),0,TAU);c.fill()}
export function line(c,q,st,w=1){c.strokeStyle=st;c.lineWidth=w;c.beginPath();q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
export function word(c,f,x=160,y=100,s=90){c.font=`900 ${s}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText('FX',x,y)}
export function frame(c,fn,t,p){c.save();box(c,0,0,320,200,'#0b0e14');fn(c,t,p);c.restore()}

