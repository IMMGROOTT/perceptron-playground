import type {StepTrace} from '../engine/types'
import {fmt,MathText} from './Math'
export const phaseTitle={input:'Load inputs',multiply:'Weighted products',summation:'Weighted sum',activation:'Step activation',prediction:'Prediction',error:'Calculate error',update:'Update parameters'}
export function StepExplainer({trace:t}:{trace?:StepTrace}){
 if(!t)return <div className="explanation"><span className="eyebrow">Ready to begin</span><h3>Every calculation, exposed.</h3><p>Press Step to follow the first sample, or Play to watch the model learn.</p><MathText value="z=\\sum_i w_i x_i+b"/></div>
 const f=fmt;let formula='',sub='',desc=''
 switch(t.phase){
 case 'input':formula='x=(x_1,\\ldots,x_n)';sub='x=('+t.inputs.map(f).join(', ')+')';desc='Load one labeled sample from the training dataset.';break
 case 'multiply':formula='p_i=w_i x_i';sub=t.inputs.map((v,i)=>'p_{'+(i+1)+'}='+f(t.weights[i])+'\\times '+f(v)+'='+f(t.weightedProducts[i])).join('\\quad ');desc='Each input is multiplied by its associated weight.';break
 case 'summation':formula='z=\\sum_i w_i x_i+b';sub='z='+t.weightedProducts.map(v=>'('+f(v)+')').join('+')+'+('+f(t.bias)+')='+f(t.weightedSum);desc='Add all weighted inputs and the bias.';break
 case 'activation':formula='\\hat y=\\begin{cases}1&z\\geq0\\\\0&z<0\\end{cases}';sub='z='+f(t.weightedSum)+'\\Rightarrow \\hat y='+t.activation;desc='The threshold converts the real-valued sum into a binary output.';break
 case 'prediction':formula='\\hat y=H(z)';sub='\\hat y='+t.prediction+' ,\\qquad y='+t.target;desc='Compare the predicted class with the expected label.';break
 case 'error':formula='e=y-\\hat y';sub='e='+t.target+'-'+t.prediction+'='+t.error;desc=t.error?'A mistake provides the direction of the parameter correction.':'The prediction is correct; no correction is required.';break
 case 'update':formula="w_i'=w_i+\\eta e x_i,\\quad b'=b+\\eta e";sub=t.weights.map((w,i)=>"w_{"+(i+1)+"}'="+f(w)+'+('+f(t.learningRate)+'\\cdot '+t.error+'\\cdot '+f(t.inputs[i])+')='+f(t.updatedWeights[i])).concat("b'="+f(t.bias)+'+('+f(t.learningRate)+'\\cdot '+t.error+')='+f(t.updatedBias)).join('\\newline ');desc='Apply the learning rule once, then proceed to the next training sample.';break
 }
 return <div className="explanation"><div className="eyebrow">Epoch {t.epoch} · Sample {t.sampleIndex+1}</div><h3>{phaseTitle[t.phase]}</h3><div className="formula"><MathText value={formula}/></div><div className="substitution">{sub.split('\\newline ').map((line,i)=><div key={i}><MathText value={line}/></div>)}</div><p>{desc}</p></div>
}
