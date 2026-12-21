// @ts-nocheck
import {TAU,r,col,box,dot,line,word} from '../canvas'
export default [
['PRT','Фейерверк',(c,t,p)=>{for(let k=0;k<3;k++){const v=t+k*.7,u=v%2,q=Math.floor(v/2)*3+k;for(let i=0;i<60*p.n;i++){const a=r(i,q)*TAU,s=30+r(q,i)*60;dot(c,50+r(q)*220+Math.cos(a)*s*u,40+r(q,1)*80+Math.sin(a)*s*u+30*u*u,2*p.z*(1-u/2),col(p,70,1-u/2,k*70))}}}],
['PRT','Вихрь-воронка',(c,t,p)=>{for(let i=0;i<300*p.n;i++){const u=(r(i)+t*.2)%1,R=(1-u)*150,a=r(i,1)*TAU+u*u*12;dot(c,160+Math.cos(a)*R,100+Math.sin(a)*R*.55,(.5+u*2)*p.z,col(p,40+u*50))}}],
['PRT','Ударная волна',(c,t,p)=>{const R=t*130%240,s=16/p.n;for(let y=s/2;y<200;y+=s)for(let x=s/2;x<320;x+=s){const dx=x-160,dy=y-100,d=Math.hypot(dx,dy)||1,f=Math.exp(-(((d-R)/18)**2));dot(c,x+dx/d*f*14,y+dy/d*f*14,(1.2+f*3)*p.z,col(p,35+f*55))}}],
['PRT','Фонтан',(c,t,p)=>{for(let i=0;i<150*p.n;i++){const u=(t*.6+r(i))%1*2,x=(r(i,1)-.5)*90,v=130+r(i,2)*70,y=190-v*u+100*u*u;line(c,[[160+x*u,y],[160+x*(u-.04),y+(v-200*u)*.04]],col(p,70),2*p.z)}}],
['PRT','Сеть связей',(c,t,p)=>{const q=[...Array(40*p.n|0)].map((_,i)=>[160+Math.sin(t*(.2+r(i)*.6)+i)*150,100+Math.cos(t*(.2+r(i,1)*.6)+i*2)*90]);q.forEach((a,i)=>{dot(c,a[0],a[1],2.5*p.z,col(p,75));q.slice(i+1).forEach(b=>{const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<55)line(c,[a,b],col(p,60,1-d/55))})})}],
['PRT','Конфетти',(c,t,p)=>{for(let i=0;i<120*p.n;i++){c.save();c.translate(r(i,2)*320+Math.sin(t*2+i)*14,(r(i)*220+t*(30+r(i,1)*50))%220-10);c.rotate(t*(r(i,3)-.5)*8+i);c.scale(1,Math.cos(t*5+i));box(c,-4*p.z,-2.5*p.z,8*p.z,5*p.z,col(p,60,1,i*47));c.restore()}}],
['PRT','Потоковое поле',(c,t,p)=>{for(let i=0;i<120*p.n;i++){let x=r(i)*320,y=r(i,1)*200;const q=[],u=(t*.4+r(i,2))%1*30;for(let j=0;j<30;j++){const a=Math.sin(x*.018/p.z)*3+Math.cos(y*.024/p.z)*3;x+=Math.cos(a)*4;y+=Math.sin(a)*4;if(j>u-7&&j<u)q.push([x,y])}line(c,q,col(p,65,.9,i%60),1.5)}}],
['PRT','Слоистый снегопад',(c,t,p)=>{for(let i=0;i<220*p.n;i++){const z=r(i,2)+.2;dot(c,(r(i)*340+Math.sin(t+i)*12*z)%320,(r(i,1)*200+t*45*z)%200,2.2*z*p.z,col(p,90,z))}}],
['PRT','Пыль колец',(c,t,p)=>{dot(c,160,100,28*p.z,col(p,45));for(let i=0;i<500*p.n;i++){const R=(45+r(i)*90)*p.z,a=r(i,1)*TAU+t*60/R,y=Math.sin(a)*R*.28;if(y>0||Math.abs(Math.cos(a)*R)>28*p.z)box(c,160+Math.cos(a)*R,100+y,1.6,1.6,col(p,50+r(i,2)*40))}}],
['PRT','Пузыри',(c,t,p)=>{for(let i=0;i<40*p.n;i++){const x=r(i,2)*320+Math.sin(t*3+i)*7,y=210-(r(i)+t*(.12+r(i,1)*.2))%1*220,R=(3+r(i,3)*11)*p.z;c.strokeStyle=col(p,75);c.beginPath();c.arc(x,y,R,0,TAU);c.stroke();dot(c,x-R*.35,y-R*.35,R*.2,'#fff')}}],
['PRT','Искры сварки',(c,t,p)=>{for(let i=0;i<90*p.n;i++){const u=(t*1.2+r(i))%1,a=-r(i,1)*Math.PI,v=60+r(i,2)*120,at=s=>{const y=90+Math.sin(a)*v*s+220*s*s;return[160+Math.cos(a)*v*s,y>180?360-y:y]};line(c,[at(u),at(Math.max(0,u-.05))],col(p,90-u*40,1,-160*u),1.8*p.z)}dot(c,160,90,4,'#fff')}]
]
