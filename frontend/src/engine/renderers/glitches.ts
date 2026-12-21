// @ts-nocheck
import {TAU,r,col,box,dot,line,word} from '../canvas'
export default [
['GLT','Горизонтальные срезы',(c,t,p)=>{const n=14*p.n|0,h=200/n;for(let i=0;i<n;i++){const q=Math.floor(t*10),o=r(i,q)>.65?(r(q,i)-.5)*70:0;c.save();c.beginPath();c.rect(0,i*h,320,h);c.clip();word(c,col(p,55,1,o?120:0),160+o,100,100*p.z);c.restore()}}],
['GLT','Волны VHS',(c,t,p)=>{for(let y=20;y<180;y+=4){c.save();c.beginPath();c.rect(0,y,320,3);c.clip();word(c,col(p,65),160+Math.sin(y*.07*p.n+t*5)*9,100,100*p.z);c.restore()}const b=t*70%240-20;for(let i=0;i<120*p.n;i++)box(c,r(i,t*30|0)*320,b+r(i)*18,8,1,'#fff9')}],
['GLT','Сдвиг блоков',(c,t,p)=>{word(c,col(p),160,100,110*p.z);const q=t*8|0;for(let i=0;i<9*p.n;i++){const x=r(i,q)*260,y=r(q,i)*170,w=20+r(i)*60;c.drawImage(c.canvas,x,y,w,18,x+(r(i,q+1)-.5)*50,y,w,18)}}],
['GLT','RGB-расслоение',(c,t,p)=>{c.globalCompositeOperation='lighter';const a=8*p.n*(1+Math.sin(t*11)*Math.sin(t*3));for(let i=0;i<3;i++)word(c,col(p,45,1,i*120),160+Math.cos(i*2.1+t*4)*a,100+Math.sin(i*2.1+t*5)*a,100*p.z)}],
['GLT','Пиксельное стекание',(c,t,p)=>{word(c,col(p),160,80,100*p.z);const w=4/p.n,y=80+25*p.z;for(let x=60;x<260;x+=w){const L=1+r(x|0)*80*Math.max(0,Math.sin(t*2+r(x|0,1)*6));c.drawImage(c.canvas,x,y,w,2,x,y,w,L)}}],
['GLT','Помехи эфира',(c,t,p)=>{const s=5/p.n,q=t*20|0;word(c,col(p),160,100,110*p.z);for(let y=0;y<200;y+=s)for(let x=0;x<320;x+=s)if(r(x+q,y)<.22+.15*Math.sin(t*3))box(c,x,y,s,s,`hsl(0 0% ${r(y+q,x)*80}% / .7)`)}],
['GLT','Фантомное эхо',(c,t,p)=>{for(let i=8*p.n|0;i>=0;i--){const v=t*3-i*.18;word(c,col(p,i?50:85,i?.25:1,i*18),160+Math.sin(v*1.7)*50+(r(t*12|0,i)>.85?25:0),100+Math.sin(v*2.3)*25,80*p.z)}}],
['GLT','Срыв кадровой',(c,t,p)=>{const o=t*90*p.n%200;for(const d of[0,-200]){c.save();c.transform(1,0,Math.sin(t*7)*.25,1,0,o+d);word(c,col(p),160-Math.sin(t*7)*25,100,100*p.z);box(c,0,0,320,8,'#fff6');c.restore()}}],
['GLT','Линза искажения',(c,t,p)=>{const m=100+Math.sin(t*2)*60;for(let y=0;y<200;y+=4){c.save();c.beginPath();c.rect(0,y,320,4);c.clip();c.translate(160,0);c.scale(1+Math.exp(-(((y-m)/25)**2))*p.n,1);word(c,col(p),0,100,80*p.z);c.restore()}}],
['GLT','Инверсные вспышки',(c,t,p)=>{word(c,col(p),160,100,120*p.z);c.globalCompositeOperation='difference';const q=t*7|0;for(let i=0;i<7*p.n;i++)box(c,r(i,q)*280,r(q,i)*180,30+r(i)*90,4+r(q)*35,i%2?'#fff':col(p,50,1,180))}],
['GLT','Дрожь контура',(c,t,p)=>{c.font=`900 ${110*p.z}px sans-serif`;c.textAlign='center';c.textBaseline='middle';const q=t*14|0;for(let i=0;i<7*p.n;i++){c.strokeStyle=col(p,60,.7,i*35);c.strokeText('FX',160+(r(i,q)-.5)*14,100+(r(q,i)-.5)*14)}}]
]
