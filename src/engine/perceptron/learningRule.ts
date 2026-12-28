export function learningRule(inputs:number[],weights:ArrayLike<number>,bias:number,eta:number,error:number){
 const weightUpdates=inputs.map(v=>eta*error*v),biasUpdate=eta*error
 return {weightUpdates,biasUpdate,updatedWeights:Array.from(weights,(w,i)=>Math.fround(w+weightUpdates[i])),updatedBias:Math.fround(bias+biasUpdate)}
}
