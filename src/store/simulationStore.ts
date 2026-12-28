import {create} from 'zustand'
import {Perceptron} from '../engine/perceptron/Perceptron'
import {evaluate} from '../engine/core/metrics'
import {shuffledIndices} from '../engine/core/random'
import {logicGates} from '../datasets/logicGates'
import {linearData} from '../datasets/linearData'
import type {Sample,StepTrace,EpochSummary} from '../engine/types'
type Mode='step'|'sample'|'epoch'
interface State {
 dataset:string; data:Sample[]; dim:number; eta:number; maxEpochs:number; seed:number; count:number; shuffle:boolean; speed:number; mode:Mode;
 model:Perceptron; initialWeights:number[]; initialBias:number; initialization:'zero'|'random'|'manual';
 epoch:number; position:number; order:number[]; phaseIndex:number; pending:StepTrace[]; history:StepTrace[]; cursor:number; epochTraces:StepTrace[]; mistakes:number; summaries:EpochSummary[]; done:boolean; playing:boolean;
 configure:(settings:Partial<Pick<State,'dataset'|'dim'|'eta'|'maxEpochs'|'seed'|'count'|'shuffle'|'initialization'|'initialWeights'|'initialBias'|'data'>>)=>void; reset:()=>void; setMode:(mode:Mode)=>void; setSpeed:(speed:number)=>void; setPlaying:(v:boolean)=>void; step:()=>void; prev:()=>void; sample:()=>void; trainEpoch:()=>void; replay:()=>void;
}
function getData(dataset:string,seed:number,count:number,dim:number):Sample[]{const d=dataset==='Linear'?linearData(count,seed):logicGates[dataset]??logicGates.AND;return d.map(s=>({inputs:Array.from({length:dim},(_,i)=>s.inputs[i]??0),target:s.target}))}
function orderFor(s:Pick<State,'data'|'shuffle'|'seed'>,epoch:number){return s.shuffle?shuffledIndices(s.data.length,s.seed+epoch):s.data.map((_,i)=>i)}
function fresh(s:State){const model=s.initialization==='random'?Perceptron.random(s.dim,s.eta,s.seed):new Perceptron(s.dim,s.eta,s.initialization==='manual'?s.initialWeights:undefined,s.initialization==='manual'?s.initialBias:0);return {model,epoch:1,position:0,order:orderFor(s,1),phaseIndex:0,pending:[],history:[],cursor:-1,epochTraces:[],mistakes:0,summaries:[],done:!s.data.length,playing:false}}
export const useSimulation=create<State>((set,get)=>({
 dataset:'AND',data:getData('AND',42,24,2),dim:2,eta:.1,maxEpochs:30,seed:42,count:24,shuffle:false,speed:5,mode:'step',model:new Perceptron(),initialWeights:[0,0],initialBias:0,initialization:'zero',epoch:1,position:0,order:[0,1,2,3],phaseIndex:0,pending:[],history:[],cursor:-1,epochTraces:[],mistakes:0,summaries:[],done:false,playing:false,
 configure:settings=>{const old=get(),s={...old,...settings};if('dataset' in settings||'dim' in settings||('seed' in settings&&s.dataset==='Linear')||('count' in settings&&s.dataset==='Linear')){s.data=s.dataset==='Custom'?old.data.map(d=>({...d,inputs:Array.from({length:s.dim},(_,i)=>d.inputs[i]??0)})):getData(s.dataset,s.seed,s.count,s.dim)}if('data' in settings)s.data=settings.data!;if(s.initialWeights.length!==s.dim)s.initialWeights=Array.from({length:s.dim},(_,i)=>s.initialWeights[i]??0);set({...s,...fresh(s)})},
 reset:()=>set(fresh(get())),setMode:mode=>set({mode,playing:false}),setSpeed:speed=>set({speed}),setPlaying:v=>set({playing:v&&!get().done}),
 step:()=>{const s=get();if(s.cursor<s.history.length-1){set({cursor:s.cursor+1});return}if(s.done||!s.data.length)return;const index=s.order[s.position],pending=s.pending.length?s.pending:s.model.trace(s.data[index],s.epoch,index);const t=pending[s.phaseIndex];let history=[...s.history,t].slice(-700),next:Partial<State>={pending,phaseIndex:s.phaseIndex+1,history,cursor:history.length-1,epochTraces:[...s.epochTraces,t]};if(t.phase==='update'){const model=new Perceptron(s.dim,s.eta,t.updatedWeights,t.updatedBias);const mistakes=s.mistakes+Number(t.error!==0);Object.assign(next,{model,mistakes,position:s.position+1,phaseIndex:0,pending:[]});if(s.position+1===s.data.length){const m=evaluate(model,s.data),converged=m.accuracy===1,done=converged||s.epoch>=s.maxEpochs;const summary:EpochSummary={epoch:s.epoch,...m,mistakes,weights:Array.from(model.weights),bias:model.bias,converged,sampleTrace:next.epochTraces!};Object.assign(next,{summaries:[...s.summaries,summary],epoch:done?s.epoch:s.epoch+1,position:0,order:orderFor(s,s.epoch+1),epochTraces:[],mistakes:0,done,playing:done?false:s.playing})}}set(next)},
 prev:()=>set(s=>({cursor:Math.max(0,s.cursor-1),playing:false})),
 sample:()=>{const s=get();if(s.done)return;set({cursor:s.history.length-1});const n=7-get().phaseIndex;for(let i=0;i<n&&!get().done;i++)get().step()},
 trainEpoch:()=>{const s=get();if(s.done)return;let n=s.data.length-s.position;while(n-->0&&!get().done)get().sample()},
 replay:()=>{const s=get();if(!s.history.length)return;let i=s.history.length-1;while(i>0&&s.history[i].phase!=='input')i--;set({cursor:i,mode:'step',playing:false})}
}))
