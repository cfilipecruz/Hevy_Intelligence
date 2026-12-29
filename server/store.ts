import Database from 'better-sqlite3'
import {readFileSync} from 'node:fs'
import type {Row} from '../src/core/history'
export function open(file:string){
 const db=new Database(file)
 db.pragma('foreign_keys=ON')
 if(!db.pragma('user_version',{simple:true})) db.transaction(()=>db.exec(readFileSync('database/migrations/001.sql','utf8')))()
 const run=(sql:string,...args:(string|number|null)[])=>db.prepare(sql).run(...args)
 const insert=db.prepare('INSERT INTO sets VALUES(?,?,?,?,?)')
 return {
 close:()=>db.close(),
 list:()=>db.prepare('SELECT * FROM sources ORDER BY imported DESC').all(),
 read:(source:string)=>db.prepare('SELECT w.id,e.name,s.ordinal,s.kind,s.kg,s.reps FROM workouts w JOIN exercises e ON w.id=e.workout JOIN sets s ON e.id=s.exercise WHERE w.source=? ORDER BY w.id,e.id,s.ordinal').all(source) as Row[],
 remove:(source:string)=>run('DELETE FROM sources WHERE id=?',source),
 replace:db.transaction((source:string,rows:Row[])=>{
 run('DELETE FROM sources WHERE id=?',source)
 run('INSERT INTO sources VALUES(?,?)',source,new Date().toISOString())
 const workouts=new Set<string>()
 const exercises=new Map<string,number>()
 for(const row of rows){
 const workout=source+'/'+row.id
 if(!workouts.has(workout)){
 run('INSERT INTO workouts VALUES(?,?)',workout,source)
 workouts.add(workout)
 }
 const key=workout+'/'+row.name
 if(!exercises.has(key)) exercises.set(key,Number(run('INSERT INTO exercises(workout,name) VALUES(?,?)',workout,row.name).lastInsertRowid))
 insert.run(exercises.get(key),row.ordinal,row.kind,row.kg,row.reps)
 }
 })
 }
}
