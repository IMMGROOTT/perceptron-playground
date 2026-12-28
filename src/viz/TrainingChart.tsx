import {useEffect,useRef} from 'react'
import {Chart,registerables} from 'chart.js'
import type {EpochSummary} from '../engine/types'
Chart.register(...registerables)
export function TrainingChart({summaries,kind,theme}:{summaries:EpochSummary[];kind:'accuracy'|'errors'|'weights';theme:string}){
 const ref=useRef<HTMLCanvasElement>(null),chart=useRef<Chart<'line'>|null>(null)
 useEffect(()=>{if(!ref.current)return;const color=theme==='dark'?'#8295ad':'#64748b',grid=theme==='dark'?'#233243':'#e3e9f1';chart.current=new Chart(ref.current,{type:'line',data:{labels:[],datasets:[]},options:{responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:kind==='weights',labels:{color,boxWidth:10,font:{size:10}}}},scales:{x:{ticks:{color,maxTicksLimit:7},grid:{color:grid}},y:{ticks:{color,maxTicksLimit:5},grid:{color:grid},...(kind==='accuracy'?{min:0,max:100}:kind==='errors'?{min:0}:{})}}}});return()=>{chart.current?.destroy();chart.current=null}},[kind,theme])
 useEffect(()=>{const c=chart.current;if(!c)return;c.data.labels=summaries.map(s=>s.epoch);const palette=['#22d3ee','#a78bfa','#fbbf24','#34d399','#fb7185'];const make=(label:string,data:number[],i=0)=>({label,data,borderColor:palette[i%palette.length],backgroundColor:palette[i%palette.length],pointRadius:2,borderWidth:2,tension:.2});c.data.datasets=kind==='accuracy'?[make('Training accuracy (%)',summaries.map(s=>s.accuracy*100))]:kind==='errors'?[make('Post-epoch misclassifications',summaries.map(s=>s.incorrectPredictions),2)]:[...Array.from({length:summaries[0]?.weights.length??0},(_,i)=>make('w'+(i+1),summaries.map(s=>s.weights[i]),i)),make('Bias',summaries.map(s=>s.bias),3)];c.update('none')},[summaries,kind,theme])
 return <div className="chart"><canvas ref={ref}/>{!summaries.length&&<div className="chart-empty">Train an epoch to collect data</div>}</div>
}
