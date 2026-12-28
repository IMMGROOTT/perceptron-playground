import {useEffect,useMemo,useState} from 'react'
import {useSimulation as useS} from '../store/simulationStore'
import {evaluate} from '../engine/core/metrics'
import {Controls} from '../components/Controls'
import {DatasetTable} from '../components/DatasetTable'
import {StepExplainer,phaseTitle} from '../components/StepExplainer'
import {PerceptronCanvas} from '../viz/PerceptronCanvas'
import {DecisionBoundary} from '../viz/DecisionBoundary'
import {TrainingChart} from '../viz/TrainingChart'
import {fmt,MathText} from '../components/Math'
import {phases,type Label} from '../engine/types'
export default function Playground({theme}:{theme:string}){
 const s=useS(),trace=s.history[s.cursor],m=evaluate(s.model,s.data),latest=s.summaries.at(-1),weights=useMemo(()=>Array.from(s.model.weights),[s.model]),[label,setLabel]=useState<Label>(1),[chart,setChart]=useState<'accuracy'|'errors'|'weights'>('accuracy')
 useEffect(()=>{if(!s.playing)return;const delay=s.mode==='epoch'?Math.max(16,220/s.speed):s.mode==='sample'?850/s.speed:1800/s.speed;const id=setInterval(()=>{const x=useS.getState();if(!x.playing||x.done)return;if(x.mode==='step')x.step();else if(x.mode==='sample')x.sample();else x.trainEpoch()},delay);return()=>clearInterval(id)},[s.playing,s.speed,s.mode])
 useEffect(()=>()=>useS.getState().setPlaying(false),[])
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes((e.target as HTMLElement).tagName))return;const a=useS.getState();if(e.code==='Space'){e.preventDefault();a.setPlaying(!a.playing)}if(e.code==='ArrowRight'){e.preventDefault();a.setPlaying(false);a.step()}if(e.code==='ArrowLeft'){e.preventDefault();a.prev()}};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener)},[])
 const phase=trace?phases.indexOf(trace.phase):-1
 return <main className="playground"><div className="intro"><div><div className="eyebrow">Deep learning lab / Practical 01</div><h1>Perceptron Playground</h1><p>Explore how a single neuron classifies data and learns from its mistakes.</p></div><div className={'status-pill '+(latest?.converged?'success':s.done?'warning':'')}><span className="status-dot"/>{latest?.converged?'Converged':s.done?'Epoch limit reached':s.playing?'Training in progress':'Ready to train'}</div></div>
 <div className="main-grid"><Controls/>
 <div className="center-pane">
 <section className="panel hero-panel"><div className="panel-heading"><div><h2>Neural computation</h2><p>Follow the signal through the perceptron</p></div><div className="segmented">{(['step','sample','epoch'] as const).map(mode=><button key={mode} className={s.mode===mode?'selected':''} onClick={()=>s.setMode(mode)}>{mode==='step'?'Step':mode==='sample'?'Sample':'Epoch'}</button>)}</div></div>
 <div className="canvas-wrap"><PerceptronCanvas trace={trace} weights={weights} bias={s.model.bias} theme={theme}/><div className="legend"><span><i style={{background:'#22d3ee'}}/>Positive weight</span><span><i style={{background:'#a78bfa'}}/>Negative weight</span><span><i style={{background:'#fbbf24'}}/>Update</span></div></div>
 <div className="phase-rail">{phases.map((p,i)=><div key={p} className={'phase '+(i===phase?'active':i<phase?'complete':'')}><span>{i+1}</span><small>{['Input','Multiply','Sum','Activate','Predict','Error','Update'][i]}</small></div>)}</div>
 <div className="playbar"><button className="primary" disabled={s.done&&s.cursor===s.history.length-1} onClick={()=>s.setPlaying(!s.playing)}>{s.playing?'Ⅱ Pause':'▶ Play'}</button><button className="secondary" aria-label="Previous step" disabled={s.cursor<=0} onClick={s.prev}>←</button><button className="secondary" aria-label="Next mathematical step" disabled={s.done&&s.cursor===s.history.length-1} onClick={()=>{s.setPlaying(false);s.step()}}>Step →</button><button className="secondary" disabled={!s.history.length} onClick={s.replay}>↶ Replay</button><label className="speed-control">Speed <input aria-label="Animation speed" type="range" min="1" max="10" value={s.speed} onChange={e=>s.setSpeed(Number(e.target.value))}/><span className="mono">{s.speed}×</span></label></div>
 </section>
 <section className="panel"><div className="panel-heading"><div><h2>Decision boundary</h2><p>Watch the classifier separate input space</p></div><div className="math-chip"><MathText value="w_1x_1+w_2x_2+b=0"/></div></div>
 <DecisionBoundary data={s.data} weights={weights} bias={s.model.bias} theme={theme} label={label} onAdd={s.dataset==='Custom'&&s.dim===2?sample=>s.configure({data:[...s.data,sample]}):undefined}/>
 <div className="legend"><span><i style={{background:'#a78bfa'}}/>Class 0</span><span><i style={{background:'#22d3ee'}}/>Class 1</span><span><i style={{background:'#fbbf24'}}/>Boundary</span><span><i className="ring"/>Misclassified</span></div>
 {weights.every(w=>w===0)&&<p className="mini-note">All weights are zero: the model predicts class {s.model.bias>=0?1:0} everywhere.</p>}
 {s.dataset==='Custom'&&s.dim===2&&<div className="custom-add"><label>Add point on plot as <select value={label} onChange={e=>setLabel(Number(e.target.value) as Label)}><option value={0}>Class 0</option><option value={1}>Class 1</option></select></label></div>}
 {s.dataset==='XOR'&&<div className="warning-box"><strong>XOR: the linear separability limit</strong><p>Opposite corners share a class. No straight line can separate them. Training stops at the epoch limit without reaching 100%.</p></div>}
 </section>
 <DatasetTable/>
 </div>
 <aside className="right-pane">
 <section className="panel stats"><div className="panel-title">Training performance <span className="live-dot"/></div><div className="accuracy"><span>Training accuracy</span><strong>{(m.accuracy*100).toFixed(0)}<small>%</small></strong><div className="progress"><div style={{width:m.accuracy*100+'%'}}/></div></div><div className="stats-grid"><div><span>Epoch</span><strong>{s.epoch}<small> / {s.maxEpochs}</small></strong></div><div><span>Sample</span><strong>{s.done?s.data.length:s.position+1}<small> / {s.data.length}</small></strong></div><div><span>Correct</span><strong className="good">{m.correctPredictions}</strong></div><div><span>Incorrect</span><strong className="bad">{m.incorrectPredictions}</strong></div></div><div className="mini-note">Online mistakes: {s.done?latest?.mistakes??0:s.mistakes} · Last completed epoch: {latest?.epoch??'—'}</div></section>
 <section className="panel"><div className="panel-heading"><h2>Training history</h2></div><div className="segmented chart-tabs">{(['accuracy','errors','weights'] as const).map(k=><button key={k} className={chart===k?'selected':''} onClick={()=>setChart(k)}>{k==='accuracy'?'Accuracy':k==='errors'?'Errors':'Weights'}</button>)}</div><TrainingChart summaries={s.summaries} kind={chart} theme={theme}/></section>
 <section className="panel"><div className="panel-title">Mathematical trace <span className="small-tag">{trace?phase+1:0}/7</span></div><StepExplainer trace={trace}/></section>
 <section className="panel"><div className="panel-title">Neuron inspector</div><div className="inspector">{weights.map((v,i)=><div key={i}><span>w{i+1}</span><strong>{fmt(v)}</strong></div>)}<div><span>Bias</span><strong>{fmt(s.model.bias)}</strong></div><div><span>Learning rate</span><strong>{fmt(s.eta)}</strong></div>{trace&&<><div><span>Input</span><strong>{trace.inputs.map(fmt).join(', ')}</strong></div><div><span>Products</span><strong>{trace.weightedProducts.map(fmt).join(', ')}</strong></div><div><span>Weighted sum</span><strong>{fmt(trace.weightedSum)}</strong></div><div><span>Activation / target</span><strong>{trace.prediction} / {trace.target}</strong></div><div><span>Error</span><strong>{trace.error}</strong></div><div><span>Δw / Δb</span><strong>{trace.weightUpdates.map(fmt).join(', ')} / {fmt(trace.biasUpdate)}</strong></div></>}</div></section>
 <section className="panel"><div className="panel-title">Epoch log</div><div className="log">{s.summaries.length?[...s.summaries].reverse().map(e=><div key={e.epoch}><span>Epoch {e.epoch} · {e.mistakes} updates</span><strong>{Math.round(e.accuracy*100)}%</strong></div>):<p className="mini-note">No completed epochs yet.</p>}</div></section>
 </aside></div>
 <section className="concepts"><details className="panel"><summary>How does a perceptron learn?</summary><p>Compute the weighted sum, apply the step function, compare the prediction to the label, then update weights and bias using the signed error. A correct prediction produces no update.</p></details><details className="panel"><summary>Why can't a perceptron solve XOR?</summary><p>One neuron creates a linear decision boundary. XOR needs a nonlinear boundary, which requires multiple neurons and layers.</p></details></section>
 </main>
}
