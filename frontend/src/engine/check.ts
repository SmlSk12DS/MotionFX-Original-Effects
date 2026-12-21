import {frame} from './canvas'
// Пусто, если ошибка, чёрный или неподвижный кадр; иначе миниатюра
export function check(x:any,fn:unknown):string{
  try{let lit=false,thumb='';const seen=new Set<number>()
    for(const t of [.35,.9,1.37,2.2]){frame(x,fn,t,{s:1,n:1,z:1,h:190});const d=x.getImageData(0,0,320,200).data;let s=0
      for(let i=0;i<d.length;i+=4){if(d[i]+d[i+1]+d[i+2]>70)lit=true;s=(s*31+d[i]+d[i+1]*3+d[i+2]*7)|0}
      seen.add(s);if(t==.9)thumb=x.canvas.toDataURL()}
    return lit&&seen.size>1?thumb:''}catch(e){console.warn(e);return ''}}
