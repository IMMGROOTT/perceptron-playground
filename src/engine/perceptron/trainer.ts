import {evaluate} from '../core/metrics'
import {shuffledIndices} from '../core/random'
import type {Sample,EpochSummary} from '../types'
import type {Perceptron} from './Perceptron'
export function trainEpoch(model:Perceptron,data:Sample[],epoch:number,shuffle=false,seed=42):EpochSummary{if(!data.length)throw new Error('Empty dataset');const order=shuffle?shuffledIndices(data.length,seed+epoch):data.map((_,i)=>i);const sampleTrace=order.flatMap(i=>model.trainSample(data[i],epoch,i));const m=evaluate(model,data);return {epoch,...m,mistakes:sampleTrace.filter(t=>t.phase==='error'&&t.error!==0).length,weights:Array.from(model.weights),bias:model.bias,converged:m.accuracy===1,sampleTrace}}
