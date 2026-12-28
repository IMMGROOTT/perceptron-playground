import {useSimulation as useS} from '../store/simulationStore'
import {fmt} from './Math'
export function Controls(){const s=useS();const cfg=s.configure
 return <aside className="sidebar">
 <div className="panel"><div className="panel-title"><span className="section-icon">◈</span> Experiment setup</div>
 <label className="field">Dataset<select value={s.dataset} onChange={e=>cfg({dataset:e.target.value})}>{['AND','OR','NAND','NOR','XOR','Linear','Custom'].map(k=><option key={k} value={k}>{k==='Linear'?'Linearly separable 2D':k==='Custom'?'Custom dataset':k+' logic gate'}</option>)}</select></label>
 <div className="mini-note">{s.dataset==='XOR'?'Non-linearly separable · 4 samples':s.data.length+' samples · Binary classification'}</div>
 {s.dataset==='Linear'&&<label className="field">Sample count<input type="number" min="4" max="200" value={s.count} onChange={e=>cfg({count:Math.min(200,Math.max(4,Number(e.target.value)||4))})}/></label>}
 <label className="field">Input features<select value={s.dim} onChange={e=>cfg({dim:Number(e.target.value)})}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>
 <label className="field">Initialization<select value={s.initialization} onChange={e=>cfg({initialization:e.target.value as typeof s.initialization})}><option value="zero">Zero weights</option><option value="random">Seeded random</option><option value="manual">Manual</option></select></label>
 <div className="field"><div className="label-row"><span>Learning rate (η)</span><strong className="mono accent">{fmt(s.eta)}</strong></div><input aria-label="Learning rate" type="range" min=".01" max="1" step=".01" value={s.eta} onChange={e=>cfg({eta:Number(e.target.value)})}/><div className="range-label"><span>0.01</span><span>1.00</span></div></div>
 <label className="field">Maximum epochs<input type="number" min="1" max="300" value={s.maxEpochs} onChange={e=>cfg({maxEpochs:Math.min(300,Math.max(1,Number(e.target.value)||1))})}/></label>
 <label className="field">Random seed<input type="number" value={s.seed} onChange={e=>cfg({seed:Number(e.target.value)||0})}/></label>
 <label className="check"><input type="checkbox" checked={s.shuffle} onChange={e=>cfg({shuffle:e.target.checked})}/> Shuffle samples each epoch</label>
 </div>
 <div className="panel"><div className="panel-title"><span className="section-icon">⌘</span> Initial parameters</div>
 <div className="weight-inputs">{Array.from(s.model.weights).map((v,i)=><label className="field" key={i}>w{i+1}<input aria-label={'Initial weight '+(i+1)} type="number" step=".1" value={fmt(s.initialization==='manual'?s.initialWeights[i]:v)} onChange={e=>{const a=Array.from(s.model.weights);a[i]=Number(e.target.value)||0;cfg({initialization:'manual',initialWeights:a,initialBias:s.model.bias})}}/></label>)}<label className="field">Bias<input aria-label="Initial bias" type="number" step=".1" value={fmt(s.initialization==='manual'?s.initialBias:s.model.bias)} onChange={e=>cfg({initialization:'manual',initialWeights:Array.from(s.model.weights),initialBias:Number(e.target.value)||0})}/></label></div>
 <button className="secondary full" onClick={()=>cfg({initialization:'random',seed:s.initialization==='random'?s.seed+1:s.seed})}>⟳ Randomize weights</button>
 </div>
 <div className="panel"><div className="panel-title">Training controls</div><button className="secondary full" disabled={s.done} onClick={()=>{s.setPlaying(false);s.sample()}}>Next sample <span>→</span></button><button className="secondary full" disabled={s.done} onClick={()=>{s.setPlaying(false);s.trainEpoch()}}>Train one epoch <span>→</span></button><button className="secondary full" disabled={s.done} onClick={()=>{s.setMode('epoch');s.setPlaying(true)}}>Train to completion <span>»</span></button><button className="secondary full danger" onClick={s.reset}>↺ Reset model</button></div>
 <div className="hint"><span className="eyebrow">Learning objective</span><p>Observe how each mistake adjusts weights and bias until a decision boundary separates the classes.</p></div>
 </aside>
}
