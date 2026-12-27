import {get,put} from '@vercel/blob'
import pg from 'pg'
function databaseUrl(value){
 if(!value)return value
 const parsed=new URL(value)
 if(['require','prefer','verify-ca'].includes(parsed.searchParams.get('sslmode'))){
 parsed.searchParams.set('sslmode','verify-full')
 }
 return parsed.href
}
const url=databaseUrl(process.env.NOTES_DATABASE_URL)
const pool=url?new pg.Pool({connectionString:url,max:3,idleTimeoutMillis:4000,connectionTimeoutMillis:8000,allowExitOnIdle:true}):null
export const sqlEnabled=!!pool
export async function blobState(){
 const file=await get('data.json',{access:'private',useCache:false})
 if(!file)throw Error('Missing source data')
 const data=await new Response(file.stream).json()
 return {data,version:file.blob.etag.replace(/^W\//,'')}
}
export async function sqlState(){
 if(!pool)throw Error('Database unavailable')
 const {rows:[r]}=await pool.query("select version, (select coalesce(jsonb_agg(body order by id),'[]') from nv_users) as users,(select coalesce(jsonb_agg(body order by id),'[]') from nv_pages) as pages from nv_version where id=1")
 if(!r)throw Error('Database not initialized')
 return {data:{users:r.users,pages:r.pages},version:r.version}
}
export async function read(){
 if(pool){
 const active=await sqlState()
 if(active.version!=='0')return active
 }
 const source=await blobState()
 if(source.data.migrationLock)throw Error('Migration in progress')
 return {data:source.data,version:'blob:'+source.version}
}
export async function write(data,version){
 if(typeof version==='string'&&version.startsWith('blob:')){
 return put('data.json',JSON.stringify(data),{access:'private',allowOverwrite:true,addRandomSuffix:false,contentType:'application/json',ifMatch:version.slice(5)})
 }
 if(!pool||!Array.isArray(data.users)||!Array.isArray(data.pages))throw Error('Invalid snapshot')
 const c=await pool.connect()
 try{
 await c.query('begin')
 if(!(await c.query('update nv_version set version=version+1 where id=1 and version=$1',[version])).rowCount)throw Error('Precondition')
 for(const name of ['users','pages']){
 const before=snapshots.get(data)?.[name]
 if(before){
 for(const x of data[name]){
 if(!before.has(x.id))throw Error('Out of scope')
 if(before.get(x.id)!==JSON.stringify(x))await c.query('update nv_'+name+' set body=$2 where id=$1',[x.id,x])
 }
 continue
 }
 await c.query('delete from nv_'+name+' where not (id=any($1::text[]))',[data[name].map(x=>x.id)])
 await c.query("insert into nv_"+name+" as t select j->>'id',j from jsonb_array_elements($1::jsonb) j on conflict(id) do update set body=excluded.body where t.body<>excluded.body",[JSON.stringify(data[name])])
 }
 if(version==='0'){
 for(const name of ['users','pages']){
 const {rows}=await c.query('select body from nv_'+name+' order by id')
 const {default:assert}=await import('node:assert/strict')
 const sort=arr=>[...arr].sort((a,b)=>a.id.localeCompare(b.id))
 assert.deepEqual(sort(rows.map(x=>x.body)),sort(data[name]))
 }
 }
 if(data.cleanup?.length)await c.query('delete from nv_media where path=any($1::text[])',[data.cleanup])
 if(data.upload){
 const {path,bytes}=data.upload
 const {rows:[size]}=await c.query('select pg_database_size(current_database())::bigint as used')
 if(Number(size.used)+bytes.length>400000000)throw Error('Storage limit')
 await c.query('insert into nv_media(path,payload) values($1,$2)',[path,bytes])
 }
 if(data.report)await c.query('insert into nv_reports(id,reporter,page,content) values($1,$2,$3,$4)',[crypto.randomUUID(),data.report.reporter,data.report.page,data.report.content])
 await c.query('commit')
 }catch(e){await c.query('rollback');throw e}finally{c.release()}
}
export async function rate(ip){
 if(!pool)return true
 const {rows}=await pool.query("insert into nv_rate as r values($1,date_trunc('minute',now()),1) on conflict(id) do update set hits=case when r.minute=excluded.minute then r.hits+1 else 1 end,minute=excluded.minute returning hits",[ip])
 if(Math.random()<0.01)await pool.query("delete from nv_rate where minute<now()-interval '1 day'")
 return rows[0].hits<=150
}

// Only rows present in this snapshot can be updated by a scoped operation.
const snapshots=new WeakMap()
export async function scoped(hash,page,accessory=false){
 if(!pool)return read()
 const {rows:[r]}=await pool.query(`
 WITH actor AS (SELECT id FROM nv_users WHERE body->>'${accessory?'accessoryHash':'hash'}'=$1),
 selected AS (SELECT body FROM nv_pages WHERE
 CASE WHEN $2::text IS NOT NULL THEN id=$2 ELSE
 (body->'members') ? (SELECT id FROM actor) OR (body->'pending') ? (SELECT id FROM actor) END),
 ids AS (SELECT id FROM actor UNION SELECT jsonb_array_elements_text(body->'members') FROM selected)
 SELECT version,(SELECT jsonb_agg(body ORDER BY id) FROM nv_users WHERE id IN (SELECT id FROM ids)) users,
 (SELECT jsonb_agg(body ORDER BY body->>'id') FROM selected) pages FROM nv_version WHERE id=1`,[hash,page])
 const data={users:r.users||[],pages:r.pages||[]}
 snapshots.set(data,Object.fromEntries(['users','pages'].map(k=>[k,new Map(data[k].map(x=>[x.id,JSON.stringify(x)]))])))
 return {data,version:r.version}
}
export async function attachment(path){
 return (await pool.query('select payload from nv_media where path=$1',[path])).rows[0]?.payload
}
