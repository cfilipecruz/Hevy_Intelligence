import {Hono} from 'hono'
import {serve} from '@hono/node-server'
import {serveStatic} from '@hono/node-server/serve-static'
import {bodyLimit} from 'hono/body-limit'
import {open} from './store'
import {demo,normalize} from './import'
const db=open('history.sqlite')
const app=new Hono()
app.use('*',async(c,next)=>{
 const host=c.req.header('host')
 if(!host||!/^127\.0\.0\.1:\d+$/.test(host)|| (c.req.method!=='GET'&&c.req.header('origin')!=='http://'+host)) return c.body(null,403)
 await next()
 c.header('Cache-Control','no-store')
 c.header('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
})
app.onError((_,c)=>c.text('Local storage error',500))
app.get('/sources',c=>c.json(db.list()))
app.get('/rows/:id',c=>c.json(db.read(c.req.param('id'))))
app.delete('/rows/:id',c=>c.json(db.remove(c.req.param('id')).changes))
app.post('/rows/:id',bodyLimit({maxSize:5000000}),async c=>{
 const id=c.req.param('id')
 if(!['Synthetic','Personal'].includes(id)) return c.body(null,400)
 try{
 const rows=id==='Synthetic'?demo:normalize(await c.req.text())
 db.replace(id,rows)
 return c.json(rows.length)
 }catch{return c.text('Check CSV fields, duplicate set numbers and disk access. Previous data retained.',400)}
})
app.use('*',serveStatic({root:'./dist'}))
const listener=serve({fetch:app.fetch,hostname:'127.0.0.1',port:0},info=>console.log('http://127.0.0.1:'+info.port))
