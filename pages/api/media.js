import {attachment,scoped,write,rate} from '../../nv/db.js'
import {digest} from '../../nv/identity.js'
export default async function media(req,res){
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Cache-Control','private, no-store')
 if(req.method!=='POST'||!req.headers.authorization?.startsWith('Bearer '))return res.status(403).end()
 const {page,key,kind,content,remove}=req.body||{}
 if(!['photo','audio'].includes(kind))return res.status(400).end()
 const {data,version}=await scoped(digest(req.headers.authorization.slice(7)),page)
 const me=data.users.find(u=>u.hash===digest(req.headers.authorization.slice(7)))
 const p=data.pages.find(p=>p.id===page)
 const n=p?.notes.find(n=>n.id===key&&!n.deleted)
 if(!me||!n||!p.members.includes(me.id)||p.scope?.[me.id]&&p.scope[me.id]!==key||!await rate(digest(me.id)))return res.status(403).end()
 const old=n[kind]
 if(!content&&!remove){
 if(!old)return res.status(404).end()
 const file=await attachment(old)
 if(!file)return res.status(404).end()
 res.setHeader('Content-Type',kind==='photo'?'image/jpeg':'audio/mp4');return res.status(200).send(file)
 }
 if(p.scope?.[me.id])return res.status(403).end()
 if(remove)delete n[kind]
 else{
 if(typeof content!=='string'||content.length>2000000)return res.status(413).end()
 const bytes=Buffer.from(content,'base64')
 if(bytes.length<12||bytes.length>1500000)return res.status(400).end()
 if(kind==='photo'?bytes.readUInt16BE(0)!==0xffd8:bytes.toString('ascii',4,8)!=='ftyp')return res.status(400).end()
 n[kind]='media/'+crypto.randomUUID()
 data.upload={path:n[kind],bytes}
 }
 if(old)data.cleanup=[old]
 try{await write(data,version)}catch(e){return res.status(e.message==='Storage limit'?507:409).end()}
 return res.json({ok:true})
}
export const config={api:{bodyParser:{sizeLimit:"3mb"}}}
