import {describe,it,expect} from 'vitest'
import {Perceptron} from '../engine/perceptron/Perceptron'
import {step} from '../engine/core/activations'
import {trainEpoch} from '../engine/perceptron/trainer'
import {boundary} from '../engine/perceptron/decisionBoundary'
import {logicGates} from '../datasets/logicGates'
describe('Explicit perceptron engine',()=>{
 it('weighted products and sum',()=>{const p=new Perceptron(2,.1,[.2,-.1],-.3);expect(p.predict([1,0]).weightedSum).toBeCloseTo(-.1);expect(p.predict([1,0]).weightedProducts[0]).toBeCloseTo(.2)})
 it('step activation uses >=0',()=>{expect(step(-.1)).toBe(0);expect(step(0)).toBe(1);expect(step(.2)).toBe(1)})
 it('prediction error',()=>{const p=new Perceptron(2,.1,[.2,-.1],-.3);expect(p.trace({inputs:[1,0],target:1})[5].error).toBe(1)})
 it('weight and bias updates match example',()=>{const p=new Perceptron(2,.1,[.2,-.1],-.3);const t=p.trainSample({inputs:[1,0],target:1})[6];expect(t.updatedWeights[0]).toBeCloseTo(.3);expect(t.updatedWeights[1]).toBeCloseTo(-.1);expect(t.updatedBias).toBeCloseTo(-.2)})
 it('seeded weights',()=>{expect(Perceptron.random(2,.1,42).weights).toEqual(Perceptron.random(2,.1,42).weights)})
 it('prediction and historical trace do not mutate model',()=>{const p=new Perceptron();const t=p.trace({inputs:[0,0],target:0});p.predict([1,1]);expect(p.bias).toBe(0);p.trainSample({inputs:[0,0],target:0});expect(t[0].bias).toBe(0)})
 for(const gate of ['AND','OR','NAND','NOR'])it(gate+' converges',()=>{const p=new Perceptron();let summary;for(let e=1;e<=100;e++){summary=trainEpoch(p,logicGates[gate],e);if(summary.converged)break}expect(summary?.accuracy).toBe(1)})
 it('XOR cannot converge',()=>{const p=new Perceptron();for(let e=1;e<=100;e++)expect(trainEpoch(p,logicGates.XOR,e).accuracy).toBeLessThan(1)})
 it('vertical boundary',()=>expect(boundary([1,0],-.5,-1,1)).toEqual([[.5,-1],[.5,1]]))
 it('zero weights',()=>expect(boundary([0,0],0,-1,1)).toBeNull())
 it('rejects invalid inputs',()=>{const p=new Perceptron();expect(()=>p.predict([NaN,1])).toThrow();expect(()=>p.predict([1])).toThrow()})
})
