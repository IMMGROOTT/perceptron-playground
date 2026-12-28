import type {Label,Sample} from '../engine/types'
const X=[[0,0],[0,1],[1,0],[1,1]]
const gate=(labels:Label[]):Sample[]=>X.map((inputs,i)=>({inputs:[...inputs],target:labels[i]}))
export const logicGates:Record<string,Sample[]>={AND:gate([0,0,0,1]),OR:gate([0,1,1,1]),NAND:gate([1,1,1,0]),NOR:gate([1,0,0,0]),XOR:gate([0,1,1,0])}
