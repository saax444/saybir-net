import {handleCallback} from '@vercel/queue'
import {scoped,write} from '../../../nv/db.js'
import {eligible,schedule,localDay,next} from '../../../nv/schedule.js'
import {notify} from '../../../nv/apns.js'
function lookup(data,page,key){
 const p=data.pages.find(x=>x.id===page)
 return [p,p?.notes.find(x=>x.id===key)]
}
export const POST=handleCallback(async ({page,key,at,generation=0,follow=false,recipient=null})=>{
 const now=Date.now()/1000
 const {data,version}=await scoped(null,page)
 const [p,n]=lookup(data,page,key)
 if(!n?.remote||n.deleted||!n.due||(n.generation||0)!==generation||(!follow&&!n.permanent&&n.due!==at))return
 if(now<at){
  if(at-now<60)throw Error('Alarm not due')
  await schedule(page,key,at,generation,follow,recipient);return
 }
 if(n.permanent&&!follow){
  const future=next(n,Math.max(now,at))
  if(future)await schedule(page,key,future,generation)
 }
 if(recipient){
 if(n.snoozes?.[recipient]!==at||now-at>300||!eligible(p,n,at).includes(recipient))return
 const target=data.users.find(u=>u.id===recipient&&u.device)
 if(!target)return
 const result=await notify(target,page,key+'-'+at,'alarm',{...n,slot:n.lastAlarm})
 if(result!=='accepted'&&result!=='invalid')throw Error('Retry snooze')
 const fresh=await scoped(null,page)
 const [,item]=lookup(fresh.data,page,key)
 if(item?.snoozes?.[recipient]===at){delete item.snoozes[recipient];await write(fresh.data,fresh.version)}
 return
 }
 if(now-at>300||n.lastAlarm>=at||(n.permanent&&localDay(now)!==localDay(at)))return
 const ids=eligible(p,n,at)
 if(!ids.length){console.log('alarm skipped completed',key,at);return}
 const targets=data.users.filter(u=>ids.includes(u.id)&&u.device&&u.serverAlarms)
 if(!targets.length)return
 if(!follow&&n.retryMinutes){
  const later=at+n.retryMinutes*60
  if(!n.permanent||localDay(later)===localDay(at))await schedule(page,key,later,generation,true)
 }
 if(n.delivery?.at!==at)n.delivery={at,accepted:[]}
 if(n.delivery.lease>now)throw Error('In progress')
 n.delivery.lease=now+9
 await write(data,version)
 const todo=targets.filter(u=>!n.delivery.accepted.includes(u.id))
 const outcomes=await Promise.all(todo.map(u=>notify(u,page,key+'-'+at,'alarm',{...n,slot:at}).catch(()=>'failed')))
 const failed=outcomes.some(x=>x!=='accepted'&&x!=='invalid')
 for(let i=0;i<5;i++){
  const fresh=await scoped(null,page)
  const [,current]=lookup(fresh.data,page,key)
  if(current?.delivery?.at!==at||(current.generation||0)!==generation)return
  current.delivery.lease=0
  todo.forEach((u,j)=>{if(['accepted','invalid'].includes(outcomes[j]))current.delivery.accepted.push(u.id)})
  if(!failed){current.lastAlarm=at;delete current.delivery}
  try{await write(fresh.data,fresh.version);break}catch(e){if(i===4)throw e}
 }
 console.log('alarm dispatched',key,at,outcomes.join(','))
 if(failed)throw Error('Retry incomplete recipients')
},{retry:(_,m)=>m.deliveryCount<10?{afterSeconds:Math.min(25,3*m.deliveryCount+2)}:{acknowledge:true}})
