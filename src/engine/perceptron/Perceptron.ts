import {assertVector} from '../core/vector'
import {seededRandom} from '../core/random'
import {predict} from './prediction'
import {learningRule} from './learningRule'
import {phases,type Sample,type StepTrace} from '../types'
export class Perceptron {
 weights:Float32Array; bias:number; learningRate:number
 constructor(dim=2,eta=.1,weights?:number[],bias=0){if(!Number.isInteger(dim)||dim<1||dim>32||!Number.isFinite(eta)||eta<=0||!Number.isFinite(bias))throw new Error('Invalid model configuration'); if(weights)assertVector(weights,dim);this.weights=new Float32Array(weights??Array(dim).fill(0));this.bias=Math.fround(bias);this.learningRate=eta}
 static random(dim:number,eta:number,seed:number){const r=seededRandom(seed);return new Perceptron(dim,eta,Array.from({length:dim},()=>r()-.5),r()-.5)}
 predict(inputs:number[]){return predict(inputs,this.weights,this.bias)}
 trace(sample:Sample,epoch=1,sampleIndex=0):StepTrace[]{if(sample.target!==0&&sample.target!==1)throw new Error('Target must be 0 or 1');const {weightedProducts,weightedSum,prediction}=this.predict(sample.inputs);const error=sample.target-prediction;const update=learningRule(sample.inputs,this.weights,this.bias,this.learningRate,error);return phases.map(phase=>({epoch,sampleIndex,phase,inputs:[...sample.inputs],weights:Array.from(this.weights),bias:this.bias,weightedProducts:[...weightedProducts],weightedSum,activation:prediction,target:sample.target,prediction,error,learningRate:this.learningRate,...update,weightUpdates:[...update.weightUpdates],updatedWeights:[...update.updatedWeights]}))}
 commit(t:StepTrace){this.weights.set(t.updatedWeights);this.bias=t.updatedBias}
 trainSample(sample:Sample,epoch=1,index=0){const traces=this.trace(sample,epoch,index);this.commit(traces[6]);return traces}
}
