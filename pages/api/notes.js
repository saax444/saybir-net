import {migrate,localDay,schedule} from '../../nv/schedule.js'
import {scoped,read,write,rate,sqlEnabled} from '../../nv/db.js'
import {proof,digest} from '../../nv/identity.js'
import {randomBytes,createHash} from 'node:crypto'
import {notify,ready} from '../../nv/apns.js'
const id = () => randomBytes(5).toString('hex').toUpperCase()
function check(ok,error='Geçersiz işlem') { if(!ok) throw Error(error) }
function clean(s,max=240){
  check(typeof s==='string' && s.trim() && s.length<=max)
  return s.trim()
}
function run(state,token,{sandboxClient,accessoryHash,accessory,expected,production,serverAlarms,day,op,name,page,target,title,due,key,done,to,permanent=false,device,invite,recovery,personal,repeat,days,rotate,retryMinutes,requestID,minutes,slot},verified){
  check(/^[a-f0-9-]{36}$/.test(token),'Oturum geçersiz')
  const hash=createHash('sha256').update(token).digest('hex')

  const {users,pages}=state
  const limited=accessory===true
  let me=users.find(u=>limited?u.accessoryHash===hash:u.hash===hash)
  if(limited){
    check(me && ['sync','tick'].includes(op) && typeof page==='string' && !device && !accessoryHash && !serverAlarms,'Aygıt yetkisi geçersiz')
    check(pages.some(x=>x.id===page&&x.members.includes(me.id)),'Sayfa erişimi kaldırıldı')
  }
  if(op==='recover'||op==='apple'){
    check(!limited)
    const found=op==='recover'?users.find(u=>u.recovery===digest(clean(recovery,64))):users.find(u=>u.apple===verified.subject)
    if(found){
      check(!me||me===found,'Önce mevcut hesabı kapatın')
      if(op==='apple')check(found.once!==verified.once,'Apple ile yeniden giriş yapın')
      me=found
      if(me.hash!==hash){delete me.device;delete me.accessoryHash;me.hash=hash}
      delete me.recovery
    }else if(op==='recover')check(false,'Kurtarma kodu geçersiz')
  }
  if(!me && ['register','apple'].includes(op)){
    check(sqlEnabled||users.length<500,'Deneme kapasitesi doldu')
    let code=id()
    while(users.some(u=>u.id===code)) code=id()
    me={id:code,name:clean(name||"Üye",32),hash}
    users.push(me)
    pages.push({id:code,members:[code],pending:[],notes:[]})
  }
  check(me,'Üyelik bulunamadı')
  let dirty=false, push
  if(op==='apple'){
    check(!me.apple||me.apple===verified.subject,'Farklı Apple hesabı')
    me.apple=verified.subject;me.once=verified.once
  }
  if(op==='erase'){
    check(!limited&&page===me.id)
    state.users=users.filter(u=>u!==me);state.pages=pages.filter(x=>x.id!==me.id)
    for(const x of state.pages){
      x.members=x.members.filter(u=>u!==me.id);x.pending=x.pending.filter(u=>u!==me.id)
      delete x.scope?.[me.id];delete x.tickets?.[me.id]
      for(const n of x.notes){
        if(n.to===me.id)n.to=null
        if(n.authorId===me.id){delete n.authorId;n.author='Silinen üye'}
        if(n.byId===me.id){delete n.byId;n.by='Silinen üye'}
        n.history=n.history?.filter(h=>h.id!==me.id)
      }
    }
    return {result:{erased:true},write:true}
  }
  if(op==='backup'){check(typeof recovery==="string"&&/^[a-f0-9-]{36}$/.test(recovery));me.recovery=digest(recovery)}
  if(!me.billing){me.billing=crypto.randomUUID();dirty=true}
  if(op==='purchase'){
   check(verified.tx.appAccountToken.toLowerCase()===me.billing)
   const field=verified.sandbox?'sandboxUntil':'proUntil'
   me[field]=Math.max(me[field]||0,verified.tx.expiresDate)
  }
  if(personal===true&&me.device&&!me.personal){me.personal=true;dirty=true}
  if(!limited && accessoryHash && accessoryHash!==me.accessoryHash){
    check(typeof accessoryHash==='string'&&/^[a-f0-9]{64}$/.test(accessoryHash))
    me.accessoryHash=accessoryHash;dirty=true
  }
  if(serverAlarms===true&&!me.serverAlarms){me.serverAlarms=true;dirty=true}
  if(device && (device!==me.device||me.production!==(production===true))){
    check(typeof device==='string'&&/^[a-f0-9]{32,512}$/.test(device))
    for(const user of users)if(user.device===device)delete user.device
    me.production=production===true;me.device=device;dirty=true
  }
  for(const x of pages){
    if(x.notes.some(n=>n.deleted&&n.deleted<Date.now()/1000-2592000)){x.notes=x.notes.filter(n=>!n.deleted||n.deleted>=Date.now()/1000-2592000);dirty=true}
    x.scope??={};x.tickets??={}
    for(const user of x.pending)if(!x.tickets[user]){x.tickets[user]=crypto.randomUUID();dirty=true}
  }
  const p=pages.find(x=>x.id===page)
  const limit=x=>{
    const owner=users.find(u=>u.id===x.id)
    const testClient=sandboxClient===true||verified?.sandbox===true
    return owner?.proUntil>Date.now()||(testClient&&owner?.sandboxUntil>Date.now())||process.env.TEST_PRO==='1'||x.id===process.env.PRO_OWNER?20:3
  }
  const room=()=>check(p.members.length<limit(p),'Sayfa dolu')
  function settings(){
   check(!repeat||['daily','week','month','custom'].includes(repeat))
   if(repeat==='custom')check(Array.isArray(days)&&days.length>0&&days.length<=7&&days.every(d=>Number.isInteger(d)&&d>=1&&d<=7))
   check(!retryMinutes||[5,10,30].includes(retryMinutes))
   return {repeat,days:repeat==='custom'?days:undefined,rotate:rotate===true,retryMinutes}
  }
  function compatible(user){
    return [...p.members,...p.pending].every(id=>{
      const other=users.find(u=>u.id===id)
      return !other?.blocked?.includes(user.id)&&!user.blocked?.includes(id)
    })
  }
  function offer(note){
    check(p.id===me.id)
    const recipient=users.find(u=>u.id===target)
    check(recipient&&compatible(recipient)&&!p.members.includes(target)&&!p.pending.includes(target),'ID bulunamadı veya bu kişi zaten sayfada ya da davetli')
    check(p.pending.length+p.members.length<limit(p),'Bekleyen davetlerle sınır doldu')
    check(!p.lastInvite||Date.now()-p.lastInvite>3000,'Biraz bekleyin')
    p.lastInvite=Date.now()
    p.pending.push(target)
    if(note)p.scope[target]=note
    const ticket=p.tickets[target]=crypto.randomUUID()
    push=()=>notify(recipient,page,ticket,!!note)
  }
  function revoke(user){
    p.pending=p.pending.filter(x=>x!==user)
    p.members=p.members.filter(x=>x!==user)
    delete p.scope[user];delete p.tickets[user]
    for(const n of p.notes)if(n.to===user)n.to=null
  }
  if(op==='report'){
    check(!limited&&p?.members.includes(me.id))
    const n=p.notes.find(x=>x.id===key&&!x.deleted)
    check(n&&(!p.scope[me.id]||p.scope[me.id]===key))
    check(['Taciz','Uygunsuz içerik','Spam','Diğer'].includes(title))
    check(!me.reportAt||Date.now()-me.reportAt>2000,'Biraz bekleyin')
    me.reportAt=Date.now()
    state.report={reporter:me.id,page:p.id,content:{reason:title,key,author:n.authorId,text:n.title,photo:n.photo,audio:n.audio}}
  }else if(op==='unblock'){
    check(!limited&&me.blocked?.includes(target))
    me.blocked=me.blocked.filter(id=>id!==target)
  }else if(op==='block'){
    check(!limited&&target!==me.id&&users.some(u=>u.id===target))
    const shared=pages.filter(x=>[me.id,target].every(id=>x.members.includes(id)||x.pending.includes(id)))
    check(shared.length,'Ortak sayfa veya davet bulunamadı')
    me.blocked=[...new Set([...(me.blocked||[]),target])]
    for(const x of shared){
      const removed=x.id===me.id?target:me.id
      x.members=x.members.filter(id=>id!==removed)
      x.pending=x.pending.filter(id=>id!==removed)
      delete x.tickets[removed];delete x.scope[removed]
      for(const n of x.notes){
        if(n.to===removed)n.to=null
        if(x.id===me.id&&n.authorId===target&&!n.deleted){
          n.deleted=Date.now()/1000;n.remote=false;n.generation=(n.generation||0)+1
        }
      }
    }
  }else if(op==='accept'||op==='decline'){
    check(p?.pending.includes(me.id)&&invite===p.tickets[me.id],'Davet artık geçerli değil')
    delete p.tickets[me.id]
    if(op==='decline')delete p.scope[me.id]
    if(op==='accept'){check(compatible(me),'Bu davet geçersiz');room(); p.members.push(me.id)}
    p.pending=p.pending.filter(x=>x!==me.id)
  } else if(!['register','sync','apple','recover','backup','purchase'].includes(op)){
    check(p?.members.includes(me.id),'Bu sayfaya erişiminiz yok')
    const scope=p.scope[me.id]
    if(scope)check((['tick','snooze'].includes(op)&&key===scope)||op==='remove')
    if(op==='invite'){
      if(key!=null)check(p.notes.some(n=>n.id===key))
      offer(key)
    }else if(op==='remove'){
      check(target!==p.id&&(me.id===p.id||target===me.id))
      revoke(target)
    }else if(op==='add'){
      if(requestID)check(typeof requestID==='string'&&requestID.length===36)
      if(!requestID||!p.notes.some(n=>n.requestID===requestID&&n.authorId===me.id)){
      check(p.notes.length<500);check(typeof permanent==="boolean")
      check(to==null||(p.members.includes(to)&&!p.scope[to]))
      check(due==null||Number.isFinite(due)&&due>0&&due<1e11)
      p.notes.unshift({id:crypto.randomUUID(),title:clean(title),author:me.name,authorId:me.id,requestID,...settings(),permanent,due,to,by:null})
      if(target)offer(p.notes[0].id)
      const receivers=users.filter(u=>u.id!==me.id&&p.members.includes(u.id)&&!p.scope[u.id]&&(!to||u.id===to)&&u.device)
      if(receivers.length){
        const original=push
        push=async()=>{
          const [receipt]=await Promise.all([original?.(),...receivers.map(u=>notify(u,page,p.notes[0].id,'note').catch(()=>'failed'))])
          return receipt
        }
      }
      }
    }else{
      const n=p.notes.find(x=>x.id===key)
      check(n&&(!n.deleted||op==='restore'),'Not bulunamadı')
      if(op==='tick'&&typeof done==='boolean') {
       const now=Date.now()/1000
       const daily=n.permanent&&n.due
       if(limited||expected!=null){
         check(!daily || Number.isInteger(day),'Gün bilgisi eksik')
         check(expected===(n.revision||0),'Not değişti. Listeyi yenileyin.')
       }
       if(daily&&day!=null)check(day===localDay(now),'Gün değişti. Güncel notu kontrol edin.')
       const completed=!!n.by&&(!daily||localDay(n.doneAt)===localDay(now))
       if(done!==completed){delete n.snoozes;if(n.rotate)n.turn=Math.max(0,(n.turn||0)+(done?1:-1));n.revision=(n.revision||0)+1;n.by=done?me.name:null;n.byId=done?me.id:null;
       n.history=[{id:me.id,name:me.name,at:now,done},...(n.history||[])].slice(0,30);
       n.doneAt=done?now:null}
      }
      else if(op==='snooze'){
       const now=Math.floor(Date.now()/1000)
       check([5,10,30].includes(minutes)&&n.remote&&expected===(n.revision||0)&&slot===n.lastAlarm&&now-slot<86400)
       check(!n.by||n.permanent&&localDay(n.doneAt)!==localDay(now))
       check(!n.permanent||localDay(now+minutes*60)===localDay(slot),'Gün değişiyor')
       n.snoozes??={};n.snoozes[me.id]=now+minutes*60
      }
      else if(op==='edit'){
        check(expected===(n.revision||0),'Not değişti')
        check(due==null||Number.isFinite(due)&&due>0&&due<1e11)
        check(to==null||(p.members.includes(to)&&!p.scope[to]))
        Object.assign(n,settings(),{title:clean(title),due,to,remote:false,revision:expected+1,generation:(n.generation||0)+1})
        delete n.lastAlarm;delete n.delivery
      }
      else if(op==='restore'){check(n.deleted);delete n.deleted;n.remote=false;n.generation=(n.generation||0)+1}
      else if(op==='delete'){for(const [user,k] of Object.entries(p.scope))if(k===key)revoke(user);n.deleted=Date.now()/1000;n.remote=false;n.revision=(n.revision||0)+1}
      else check(false)
    }
  }
  const person=id=>({id,name:users.find(u=>u.id===id).name})
  const result={blocked:me.blocked||[],billing:me.billing,me:person(me.id),invites:pages.filter(x=>x.pending.includes(me.id)).map(x=>({...person(x.id),ticket:x.tickets[me.id],single:!!x.scope[me.id]})),
    pages:pages.filter(x=>x.members.includes(me.id)).map(x=>({id:x.id,limit:limit(x),single:!!x.scope[me.id],members:x.members.filter(u=>!x.scope[me.id]||u===me.id||u===x.id).map(u=>({...person(u),single:!!x.scope[u]})),pending:x.id===me.id?x.pending:[],notes:x.notes.filter(n=>!n.deleted&&(!x.scope[me.id]||n.id===x.scope[me.id])),trash:x.scope[me.id]?[]:x.notes.filter(n=>n.deleted)}))}
  if(limited){
    const current=result.pages.find(x=>x.id===page);delete current.trash
    return {result:{...current,pending:[]},write:op==='tick'||dirty}
  }
  return {result,push,write:op!=='sync'||dirty}
}
const limits=new Map()
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 if(req.method!=='POST')return res.status(405).json({error:'POST'})
 const ip=req.headers['x-real-ip']||'unknown'
 const minute=Math.floor(Date.now()/60000)
 if(limits.size>10000)limits.clear()
 const entry=limits.get(ip)
 const count=entry?.minute===minute?entry.count+1:1
 limits.set(ip,{count,minute})
 if(count>150)return res.status(429).json({error:'Biraz bekleyin'})
 try{
 if(!req.headers.authorization?.startsWith('Bearer ')||Number(req.headers['content-length'])>24576)return res.status(400).json({error:'Geçersiz istek'})
 const body=typeof req.body==='string'?JSON.parse(req.body):req.body
 if(!body||JSON.stringify(body).length>24576)return res.status(400).json({error:'İstek çok uzun'})
 if(!await rate(digest(ip)))return res.status(429).json({error:'Biraz bekleyin'})
 let verified
 try{verified=await proof(body,req.headers.authorization.slice(7))}catch{return res.status(400).json({error:'Apple doğrulaması başarısız'})}
 for(let i=0;i<4;i++){
 const hash=digest(req.headers.authorization.slice(7))
 const narrow=['sync','tick','snooze','edit','restore','delete','backup','purchase','remove','decline','report'].includes(body.op)||body.op==='add'&&!body.target
 let snapshot=narrow?await scoped(hash,null,body.accessory===true):await read()
 if(narrow&&body.device&&snapshot.data.users.find(u=>u.hash===hash)?.device!==body.device)snapshot=await read()
 const {data,version}=snapshot
 res.setHeader?.("X-Notes-Store",String(version).startsWith("blob:")?"blob":"postgres")
 const attachments=()=>data.pages.flatMap(p=>p.notes.flatMap(n=>[n.audio,n.photo]).filter(Boolean))
 const files=attachments()
 let update
 try{update=run(data,req.headers.authorization.slice(7),body,verified)}catch(e){return res.status(400).json({error:e.message})}
 if(update.result.me&&await migrate(data,update.result.me.id))update.write=true
 if(body.op==='snooze'){
 const n=update.result.pages.find(p=>p.id===body.page).notes.find(n=>n.id===body.key)
 await schedule(body.page,n.id,n.snoozes[update.result.me.id],n.generation,true,update.result.me.id)
 }
 if(update.write){
 try{await write(data,version)}
 catch(e){if(i<3&&/Precondition|already exists|condition/i.test(e.name+e.message))continue;throw e}
 }
 if(files.length){
 const keep=new Set(attachments())
 const lost=files.filter(path=>!keep.has(path))
 if(lost.length)await (await import('@vercel/blob')).del(lost)
 }
 if(update.push)update.result.delivery=await update.push().catch(()=>'failed')
 if(body.op==='register')update.result.signingReady=ready()
 return res.json(update.result)
 }
 }catch(e){console.error(e.name,e.message.replace(/https?:[^ ]+/g,'url').slice(0,160));return res.status(503).json({error:'Servis geçici olarak kullanılamıyor'})}
}
