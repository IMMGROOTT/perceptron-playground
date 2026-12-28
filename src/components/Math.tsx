import katex from 'katex'
import 'katex/dist/katex.min.css'
export const fmt=(n:number)=>Number.isFinite(n)?(+n.toFixed(4)).toString():'—'
export function MathText({value}:{value:string}){return <span className="math" dangerouslySetInnerHTML={{__html:katex.renderToString(value,{throwOnError:false,displayMode:false})}}/>}
