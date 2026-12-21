// @ts-nocheck
import {TAU,r,col,box,dot,line,word} from '../canvas'
export default [
['APR','Диафрагма',(c,t,p)=>{const R=(1-Math.cos(t*2))*90,m=6*p.n+2|0;c.beginPath();for(let i=0;i<m;i++)c.lineTo(160+Math.cos(i/m*TAU+t)*R*p.z,100+Math.sin(i/m*TAU+t)*R*p.z);c.clip();box(c,0,0,320,200,col(p,25));word(c,col(p,80))}],
['APR','Жалюзи',(c,t,p)=>{const n=10*p.n|0,w=320/n;c.beginPath();for(let i=0;i<n;i++){const k=Math.max(0,Math.min(1,Math.sin(t*2-i*.25)*.8+.5));c.rect(i*w+w*(1-k)/2,0,w*k,200)}c.clip();word(c,col(p),160,100,130*p.z)}],
['APR','Пиксельное растворение',(c,t,p)=>{word(c,col(p),160,100,130*p.z);const s=10/p.n,u=(1-Math.cos(t*1.8))/2;for(let y=0;y<200/s;y++)for(let x=0;x<320/s;x++)if(r(x,y)<u)box(c,x*s,y*s,s+1,s+1,'#0b0e14')}],
['APR','Сборка из роя',(c,t,p)=>{const k=Math.min(1,Math.max(0,1.6*Math.sin(t*1.5)**2-.2)),m=180*p.n|0;for(let i=0;i<m;i++){const a=i/m*TAU,R=(i/m*16%2<1?70:45)*p.z;dot(c,r(i)*320*(1-k)+(160+Math.cos(a)*R)*k,r(i,1)*200*(1-k)+(100+Math.sin(a)*R)*k,2,col(p))}}],
['APR','Переворот плиток',(c,t,p)=>{const s=40/p.n;for(let y=0;y<200;y+=s)for(let x=0;x<320;x+=s){const a=Math.cos(Math.max(0,Math.min(Math.PI,(t*2%7)*1.6-(x+y)/90))),w=s*Math.abs(a),h=s*Math.min(1,p.z*.9);box(c,x+(s-w)/2,y+(s-h)/2,w,h,col(p,a>0?30:65,1,a>0?0:90))}}],
['APR','Жидкое заполнение',(c,t,p)=>{const y=190-(1-Math.cos(t*1.4))*90;word(c,col(p,25),160,100,130*p.z);c.beginPath();c.moveTo(0,200);for(let x=0;x<=320;x+=8)c.lineTo(x,y+Math.sin(x*.04*p.n+t*5)*9);c.lineTo(320,200);c.clip();word(c,col(p,70),160,100,130*p.z)}],
['APR','Секторная развёртка',(c,t,p)=>{const a=t*2%(TAU*2),m=5*p.n|0;c.beginPath();for(let i=0;i<m;i++){const s=i*TAU/m-1.57;c.moveTo(160,100);c.arc(160,100,220,s,s+TAU/m*Math.min(1,a<TAU?a/TAU:2-a/TAU))}c.clip();word(c,col(p),160,100,130*p.z)}],
['APR','Капли дождя',(c,t,p)=>{const u=t%4;c.beginPath();for(let i=0;i<40*p.n;i++){const R=Math.max(0,u-r(i)*2)*22*p.z,x=r(i,1)*320,y=r(i,2)*200;c.moveTo(x+R,y);c.arc(x,y,R,0,TAU)}c.clip();box(c,0,0,320,200,col(p,25));word(c,col(p,80),160,100,130)}],
['APR','Прилёт из глубины',(c,t,p)=>{for(let i=5*p.n|0;i>=0;i--){const u=Math.min(1,Math.max(0,t%3-i*.08));c.globalAlpha=u*(i?.25:1);word(c,col(p,i?50:80),160,100,(90+(1-u)**3*260)*p.z)}}],
['APR','Раздвижные створки',(c,t,p)=>{word(c,col(p),160,100,130*p.z);const o=(1-Math.cos(t*1.7))/2,m=4*p.n|0,h=200/m;for(let i=0;i<m;i++){const d=Math.min(1,Math.max(0,o*1.6-i/m*.6))*160;box(c,-d,i*h,160,h-1,col(p,22,1,i*12));box(c,160+d,i*h,160,h-1,col(p,30,1,i*12))}}],
['APR','Прорисовка контура',(c,t,p)=>{c.font=`900 ${120*p.z}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.setLineDash([600*Math.min(1,t%3/2)/p.n+1,600]);c.lineWidth=3;c.strokeStyle=col(p,70);c.strokeText('FX',160,100);c.globalAlpha=Math.max(0,t%3-2);c.fillStyle=col(p);c.fillText('FX',160,100)}]
]
