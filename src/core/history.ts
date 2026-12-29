export type Row={id:string,name:string,ordinal:number,kind:string,kg:number|null,reps:number|null}
export function history(rows:Row[], reps:number){
 const sessions=new Map<string,number>()
 for(const row of rows){
   if(row.kind!=='normal'||row.reps!==reps||row.kg===null||row.kg<=0) continue
   sessions.set(row.id,Math.max(row.kg,sessions.get(row.id)??0))
 }
 const points=Array.from(sessions,([date,value])=>({date,value})).sort((a,b)=>a.date.localeCompare(b.date))
 const delta=points.length>=2?points.at(-1)!.value-points[0].value:null
 return {points,delta}
}
