export function assertVector(values:ArrayLike<number>,size:number){if(values.length!==size||Array.from(values).some(v=>!Number.isFinite(v)))throw new Error('Input must contain exactly '+size+' finite values')}
export function products(a:ArrayLike<number>,b:ArrayLike<number>){assertVector(a,b.length);return Array.from(a,(v,i)=>v*b[i])}
