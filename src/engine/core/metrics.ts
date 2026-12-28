import type {Sample} from '../types'
import type {Perceptron} from '../perceptron/Perceptron'
export function evaluate(model:Perceptron,data:Sample[]){const correctPredictions=data.filter(s=>model.predict(s.inputs).prediction===s.target).length;return{correctPredictions,incorrectPredictions:data.length-correctPredictions,accuracy:data.length?correctPredictions/data.length:0}}
