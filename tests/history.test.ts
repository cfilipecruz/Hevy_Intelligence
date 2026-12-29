import {test,expect} from 'vitest'
import {normalize,demo} from '../server/import'
import {open} from '../server/store'
import {history} from '../src/core/history'
const header='start_time,exercise_title,set_index,set_type,reps,weight_lbs\n'
const line='"1 Jan 2025, 09:00:00",Press,0,normal,8,100'
test('conversion and missing values',()=>{
 expect(normalize(header+line)[0].kg).toBeCloseTo(45.359237,6)
 expect(normalize(header+line.slice(0,-3))[0].kg).toBeNull()
 expect(()=>normalize(header+line+'x')).toThrow()
})
test('atomic snapshots, isolation and evidence',()=>{
 const db=open(':memory:')
 db.replace('Synthetic',demo)
 db.replace('Synthetic',demo)
 const rows=db.read('Synthetic')
 expect(rows).toHaveLength(40)
 expect(history(rows.filter(r=>r.name.startsWith('Bench')),8).delta).toBe(10)
 expect(history(rows,6).delta).toBeNull()
 expect(()=>db.replace('Synthetic',[demo[0],demo[0]])).toThrow()
 expect(db.read('Synthetic')).toEqual(rows)
 db.replace('Personal',normalize(header+line))
 db.remove('Synthetic')
 expect(db.read('Synthetic')).toEqual([])
 expect(db.read('Personal')).toHaveLength(1)
 db.close()
})
