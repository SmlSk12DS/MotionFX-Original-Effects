<script setup lang="ts">
import {ref,reactive,computed,onMounted} from 'vue'
import {EFFECTS,CATS} from './engine'
import {frame} from './engine/canvas'
import {check} from './engine/check'
import {source} from './engine/source'
const go=(window as any).go?.main?.App
const tc=document.createElement('canvas');tc.width=320;tc.height=200
const tx=tc.getContext('2d',{willReadFrequently:true})
const num:Record<string,number>={}
const ok=EFFECTS.map(([cat,name,fn]:any)=>({id:cat+'-'+String(num[cat]=(num[cat]||0)+1).padStart(3,'0'),cat,name,fn,thumb:check(tx,fn)})).filter((e:any)=>e.thumb)
const count=(k:any)=>ok.filter((e:any)=>e.cat==k).length
const cat=ref(''),q=ref(''),cur=ref<any>(ok[0]),msg=ref(''),paused=ref(false),fav=ref<string[]>([])
const view=ref<HTMLCanvasElement>(),area=ref<HTMLTextAreaElement>()
const def={s:1,n:1,z:1,h:190},p=reactive({...def})
const sliders=[['s','Скорость',.1,3,.1],['n','Плотность',.3,2,.1],['z','Размер',.5,1.8,.1],['h','Оттенок',0,360,1]] as const
const shown=computed(()=>ok.filter((e:any)=>(!cat.value||(cat.value=='fav'?fav.value.includes(e.id):e.cat==cat.value))&&(e.id+' '+e.name).toLowerCase().includes(q.value.trim().toLowerCase())))
const code=computed(()=>source(cur.value,p))
onMounted(async()=>{
  let last=0,time=0
  requestAnimationFrame(function loop(ms){if(!paused.value)time+=Math.min(.1,(ms-last)/1000)*p.s;last=ms;frame(view.value!.getContext('2d'),cur.value.fn,time,{...p});requestAnimationFrame(loop)})
  try{fav.value=(go?await go.Favorites():JSON.parse(localStorage.getItem('fav')||'[]'))||[]}catch{}
})
async function star(){const id=cur.value.id;fav.value=fav.value.includes(id)?fav.value.filter(x=>x!=id):[...fav.value,id];try{go?await go.SetFavorites([...fav.value]):localStorage.setItem('fav',JSON.stringify(fav.value))}catch{msg.value='Избранное не сохранилось'}}
async function copy(){try{await navigator.clipboard.writeText(code.value)}catch{area.value!.select();if(!document.execCommand('copy'))return msg.value='Откройте код и скопируйте вручную'}msg.value='Код скопирован'}
async function save(){if(await go.SaveCode(cur.value.id,code.value))msg.value='Файл сохранён'}
</script>
<template>
  <header>
    <h1>MotionFX</h1>
    <div><progress :value="ok.length" max="1000"></progress> {{ok.length}} из 1000 эффектов</div>
    <input v-model="q" type="search" placeholder="Название или ID" aria-label="Поиск">
  </header>
  <div class="app">
    <nav>
      <button :aria-pressed="!cat" @click="cat=''">Все эффекты <b>{{ok.length}}</b></button>
      <button :aria-pressed="cat=='fav'" @click="cat='fav'">Избранное <b>{{fav.length}}</b></button>
      <button v-for="(n,k) in CATS" :key="k" :aria-pressed="cat==k" @click="cat=String(k)">{{n}} <b>{{count(k)}}</b></button>
    </nav>
    <main>
      <button v-for="e in shown" :key="e.id" class="card" :aria-pressed="cur.id==e.id" @click="cur=e;msg=''"><img :src="e.thumb" alt="">{{e.name}}<small>{{e.id}}</small></button>
      <p v-if="!shown.length">Ничего не найдено. Измените запрос или категорию.</p>
    </main>
    <aside>
      <canvas ref="view" width="320" height="200"></canvas>
      <h2>{{cur.name}} <small>{{cur.id}}</small></h2>
      <label v-for="[k,name,min,max,step] in sliders" :key="k">{{name}}<input type="range" :min="min" :max="max" :step="step" v-model.number="p[k]"><output>{{p[k]}}</output></label>
      <div class="actions">
        <button @click="paused=!paused">{{paused?'Продолжить':'Пауза'}}</button>
        <button @click="Object.assign(p,def)">Сбросить</button>
        <button @click="star">{{fav.includes(cur.id)?'Убрать из избранного':'В избранное'}}</button>
        <button class="main" @click="copy">Копировать код</button>
        <button v-if="go" @click="save">Сохранить HTML</button>
      </div>
      <p role="status">{{msg}}</p>
      <details><summary>Исходный код</summary><textarea ref="area" readonly :value="code"></textarea></details>
    </aside>
  </div>
</template>
<style>
:root{--bg:#f1f0f7;--panel:#fff;--fg:#1d1a2e;--mute:#66627f;--line:#d9d6e8;--acc:#6237e8;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#17152a;--panel:#232040;--fg:#edeafb;--mute:#a9a5c6;--line:#3a3660;--acc:#ffb454;color-scheme:dark}}
:root[data-theme=dark]{--bg:#17152a;--panel:#232040;--fg:#edeafb;--mute:#a9a5c6;--line:#3a3660;--acc:#ffb454;color-scheme:dark}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.4 "Segoe UI",system-ui,sans-serif}
header{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;padding:12px 16px;border-bottom:1px solid var(--line)}
h1{font-size:22px;margin:0}header input{margin-left:auto;min-width:220px}
progress{accent-color:var(--acc);vertical-align:middle}
button,input[type=search]{font:inherit;color:inherit;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:7px 11px}
button{cursor:pointer}button:hover{border-color:var(--acc)}
.app{display:grid;grid-template-columns:230px minmax(0,1fr) 390px;gap:16px;padding:16px;align-items:start}
nav{display:flex;flex-direction:column;gap:2px}
nav button{display:flex;justify-content:space-between;gap:10px;background:none;border-color:transparent;text-align:left;white-space:nowrap}
nav [aria-pressed=true],.actions .main{background:var(--acc);color:var(--bg)}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.card{padding:6px;text-align:left}.card[aria-pressed=true]{outline:2px solid var(--acc)}
small{display:block;color:var(--mute);font-size:12px;font-weight:400}
img,canvas{width:100%;display:block;border-radius:8px;margin-bottom:4px}
aside{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto;background:var(--panel);border-radius:14px;padding:12px}
h2{font-size:18px;margin:8px 0}
label{display:grid;grid-template-columns:80px 1fr 34px;gap:8px;align-items:center}
input[type=range]{accent-color:var(--acc);width:100%}
.actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
textarea{width:100%;height:240px;box-sizing:border-box;font:12px Consolas,monospace;background:var(--bg);color:var(--fg)}
@media(max-width:950px){.app{grid-template-columns:minmax(0,1fr)}nav{flex-direction:row;overflow-x:auto}aside{order:-1;position:static;max-height:none}}
</style>
