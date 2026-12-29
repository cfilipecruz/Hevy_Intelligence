import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {history,type Row} from './core/history'
import './style.css'
async function request(path:string,options?:RequestInit){
 const response=await fetch('/'+path,options)
 if(!response.ok) throw Error(response.status===400?await response.text():'Check file size and local server.')
 return response.json()
}
function App(){
 const [sources,list]=useState<{id:string,imported:string}[]>([])
 const [source,select]=useState('')
 const [rows,set]=useState<Row[]>([])
 const [name,choose]=useState('')
 const [reps,target]=useState(8)
 const [message,status]=useState('')
 const [busy,lock]=useState(false)
 async function refresh(id='',method='GET',body?:File){
 lock(true)
 status('')
 try{
 if(method!=='GET'){
 if((method==='DELETE'||sources.some(s=>s.id===id))&&!confirm(method==='DELETE'?'Delete this dataset?':'Replace this entire dataset, including sessions absent from the file?')) return
 const count=await request('rows/'+id,{method,body})
 status(method==='DELETE'?'Deleted':count+' sets imported')
 }
 const available=await request('sources')
 list(available)
 const active=method==='DELETE'||!id?available[0]?.id:id
 const data:Row[]=active?await request('rows/'+active):[]
 select(active||'')
 set(data)
 choose(data[0]?.name||'')
 }catch(error){status(String(error))}
 finally{lock(false)}
 }
 useEffect(()=>{void refresh()},[])
 const evidence=rows.filter(r=>r.name===name)
 const {points,delta}=history(evidence,reps)
 const peak=Math.max(1,...points.map(p=>p.value))
 return <main><header>▰　Hevy Intelligence <small>LOCAL</small></header>
 <fieldset disabled={busy}>
 <h1>Training history</h1>
 <button onClick={()=>refresh('Synthetic','POST')}>Load synthetic example</button>
 <label> Import personal CSV <input type="file" accept=".csv" onChange={event=>{
 const file=event.target.files?.[0]
 if(file) void refresh('Personal','POST',file)
 event.target.value=''
 }}/></label>
 <p role="status">{message}</p>
 {source&&<>
 <select aria-label="Dataset" value={source} onChange={e=>refresh(e.target.value)}>{sources.map(s=><option key={s.id}>{s.id}</option>)}</select>
 <button onClick={()=>refresh(source,'DELETE')}>Delete dataset</button>
 <p>{source} · {new Set(rows.map(r=>r.id)).size} sessions · {rows.filter(r=>r.kg===null||r.reps===null).length} sets missing weight or reps · Coverage unverified</p>
 <section>
 <select aria-label="Exercise" value={name} onChange={e=>choose(e.target.value)}>{Array.from(new Set(rows.map(r=>r.name)),n=><option key={n}>{n}</option>)}</select>
 <label> Exact reps <input type="number" min="1" value={reps||''} onChange={e=>target(Number(e.target.value))}/></label>
 <h2>{delta===null?'Need two comparable sessions':delta===0?'Same load at both endpoints':(delta>0?'+':'')+Number(delta.toFixed(6))+' kg at '+reps+' reps'}</h2>
 <p>Highest positive normal-set load per session · {points.length} matches · Missing values skipped</p>
 {points.length>0&&<><p>{points[0].date} → {points.at(-1)!.date} · Last minus first. Equipment or effort may differ. Verify the same variant below.</p>
 <div>{points.map(p=><a href={'#'+p.date} key={p.date}>{p.date.slice(0,10)} <span style={{width:50*p.value/peak+'%'}}/> {+p.value.toFixed(4)} kg</a>)}</div></>}
 </section>
 <h2>Source sets · {name}</h2>
 <table><thead><tr>{['Local start','Set','Type','kg','Reps'].map(t=><th key={t}>{t}</th>)}</tr></thead>
 <tbody>{evidence.map((r,i)=><tr key={i} id={evidence[i-1]?.id!==r.id?r.id:undefined}><td>{r.id}</td><td>{r.ordinal}</td><td>{r.kind}</td><td>{r.kg??'—'}</td><td>{r.reps??'—'}</td></tr>)}</tbody></table>
 </>}
 </fieldset></main>
}
createRoot(document.getElementById('root')!).render(<App/>)
