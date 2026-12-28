export type Label = 0 | 1
export interface Sample { inputs: number[]; target: Label }
export type Phase='input'|'multiply'|'summation'|'activation'|'prediction'|'error'|'update'
export interface StepTrace { epoch:number; sampleIndex:number; phase:Phase; inputs:number[]; weights:number[]; bias:number; weightedProducts:number[]; weightedSum:number; activation:Label; target:Label; prediction:Label; error:number; learningRate:number; weightUpdates:number[]; biasUpdate:number; updatedWeights:number[]; updatedBias:number }
export interface EpochSummary { epoch:number; accuracy:number; mistakes:number; correctPredictions:number; incorrectPredictions:number; weights:number[]; bias:number; converged:boolean; sampleTrace:StepTrace[] }
export const phases:Phase[]=['input','multiply','summation','activation','prediction','error','update']
