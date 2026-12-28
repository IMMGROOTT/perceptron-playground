import {seededRandom} from '../engine/core/random'
import type {Sample} from '../engine/types'
export function linearData(count=24,seed=42):Sample[]{const r=seededRandom(seed);return Array.from({length:count},(_,i)=>{const x=r()*2-1,y=r()*2-1;return{inputs:[+(x.toFixed(2)),+(y.toFixed(2))],target: x+y>=0?1:0}}).map(s=>({...s,target:s.inputs[0]+s.inputs[1]>=0?1:0}))}
