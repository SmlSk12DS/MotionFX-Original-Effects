import {createCanvas} from '@napi-rs/canvas'
import {EFFECTS} from '../../frontend/src/engine'
import {check} from '../../frontend/src/engine/check'
const x=createCanvas(320,200).getContext('2d')
const bad=EFFECTS.filter(([,,fn])=>!check(x,fn)).map(e=>e[1])
console.log(`passed ${EFFECTS.length-bad.length}/${EFFECTS.length}`,bad,'unique names:',new Set(EFFECTS.map(e=>e[1])).size)
