import {parse} from 'csv-parse/sync'
import {z} from 'zod'
import type {Row} from '../src/core/history'
const number=z.string().regex(/^\d{1,5}(\.\d{1,6})?$/).transform(Number)
const schema=z.object({
 start_time:z.string(),exercise_title:z.string().min(1).max(200),
 set_index:z.string().regex(/^\d{1,5}$/).transform(Number),
 set_type:z.enum(['normal','warmup','failure','dropset']),
 reps:z.union([z.literal('').transform(()=>null),number.pipe(z.number().int())]),
 weight_kg:number.optional(),weight_lbs:number.optional()
})
function timestamp(value:string){
 const parts=value.match(/^(\d\d?) ([A-Za-z]{3}) (\d{4}), (\d\d:\d\d:\d\d)$/)
 if(!parts) throw Error()
 const month='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').indexOf(parts[2])+1
 const stamp=[parts[3],String(month).padStart(2,'0'),parts[1].padStart(2,'0')].join('-')+'T'+parts[4]
 if(new Date(stamp+'Z').toISOString().slice(0,19)!==stamp) throw Error()
 return stamp
}
export function normalize(csv:string):Row[]{
 const records:Record<string,string>[]=parse(csv,{bom:true,skip_empty_lines:true,columns:(headers:string[])=>{
 if(new Set(headers).size!==headers.length||headers.includes('weight_kg')===headers.includes('weight_lbs')) throw Error()
 return headers
 }})
 if(!records.length||records.length>50000) throw Error()
 return records.map(record=>{
 const data=schema.parse({...record,weight_kg:record.weight_kg||undefined,weight_lbs:record.weight_lbs||undefined})
 return {id:timestamp(data.start_time),name:data.exercise_title,ordinal:data.set_index,kind:data.set_type,reps:data.reps,kg:data.weight_kg??(data.weight_lbs===undefined?null:data.weight_lbs*0.45359237)}
 })
}
export const demo=Array.from({length:10},(_,i)=>['Bench press · Barbell','Squat · Barbell'].flatMap((name,j)=>[0,1].map(ordinal=>({
 id:new Date(Date.UTC(2026,8,1+i*4,9)).toISOString().slice(0,19),name,ordinal,kind:'normal',kg:50+j*30+2.5*Math.floor(i/(j+2)),reps:8-ordinal
})))) .flat()
