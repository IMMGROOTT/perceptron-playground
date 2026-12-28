import {beforeEach,describe,expect,it} from 'vitest'
import {useSimulation} from '../store/simulationStore'
const state=()=>useSimulation.getState()
beforeEach(()=>state().configure({dataset:'AND',dim:2,eta:.1,maxEpochs:30,seed:42,shuffle:false,initialization:'zero'}))
describe('Simulation controls and history',()=>{
 it('applies weights only when the update operation executes',()=>{for(let i=0;i<6;i++)state().step();expect(state().model.bias).toBe(0);state().step();expect(state().model.bias).toBeCloseTo(-.1);expect(state().history.length).toBe(7)})
 it('does not apply an update again when replaying history',()=>{state().sample();const w=Array.from(state().model.weights),b=state().model.bias;state().replay();for(let i=0;i<6;i++)state().step();expect(state().model.bias).toBe(b);expect(Array.from(state().model.weights)).toEqual(w);expect(state().history.length).toBe(7)})
 it('trains to actual AND convergence',()=>{while(!state().done)state().trainEpoch();expect(state().summaries.at(-1)?.converged).toBe(true);expect(state().summaries.at(-1)?.accuracy).toBe(1)})
 it('stops XOR at the configured maximum',()=>{state().configure({dataset:'XOR',maxEpochs:7});while(!state().done)state().trainEpoch();expect(state().summaries).toHaveLength(7);expect(state().summaries.at(-1)?.accuracy).toBeLessThan(1)})
 it('dataset change resets training and pauses',()=>{state().trainEpoch();state().setPlaying(true);state().configure({dataset:'OR'});expect(state().history).toEqual([]);expect(state().summaries).toEqual([]);expect(state().epoch).toBe(1);expect(state().playing).toBe(false);expect(state().model.weights).toEqual(new Float32Array([0,0]))})
 it('supports custom point edits and extra dimensions',()=>{state().configure({dataset:'Custom',dim:3});state().configure({data:[{inputs:[1,2,3],target:0}]});state().sample();expect(state().summaries).toHaveLength(1);expect(state().model.weights.length).toBe(3)})
 it('records actual epoch metrics independently from online mistakes',()=>{state().trainEpoch();const e=state().summaries[0];const correct=state().data.filter(s=>state().model.predict(s.inputs).prediction===s.target).length;expect(e.correctPredictions).toBe(correct);expect(e.mistakes).toBe(e.sampleTrace.filter(p=>p.phase==='error'&&p.error!==0).length)})
})
