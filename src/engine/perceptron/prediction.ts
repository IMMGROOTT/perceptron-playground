import {products} from '../core/vector'
import {step} from '../core/activations'
export function predict(inputs:number[],weights:ArrayLike<number>,bias:number){const weightedProducts=products(inputs,weights),weightedSum=weightedProducts.reduce((a,b)=>a+b,bias);return{weightedProducts,weightedSum,prediction:step(weightedSum)}}
