import {r,col,box,dot,line,word,frame} from './canvas'
export const source=(e:any,p:object)=>`<!doctype html>
<meta charset="utf-8">
<!-- ${e.id} ${e.name} -->
<canvas id="v" width="320" height="200"></canvas>
<script>
const TAU=2*Math.PI;
${[r,col,box,dot,line,word,frame].join('\n')}
const params=${JSON.stringify(p)};
const effect=${e.fn};
const ctx=document.getElementById('v').getContext('2d');
requestAnimationFrame(function loop(ms){frame(ctx,effect,ms/1000*params.s,params);requestAnimationFrame(loop)});
<\/script>`
