import {send} from '@vercel/queue'
const day=86400
export const localDay=t=>Math.floor((t+10800)/day)
const date=t=>new Date((t+10800)*1000)
export function occurs(n,t){
 const a=date(n.due),b=date(t)
 if(n.repeat==='week')return a.getUTCDay()===b.getUTCDay()
 if(n.repeat==='custom')return n.days.includes(b.getUTCDay()+1)
 if(n.repeat==='month')return Math.min(a.getUTCDate(),new Date(Date.UTC(b.getUTCFullYear(),b.getUTCMonth()+1,0)).getUTCDate())===b.getUTCDate()
 return true
}
export function next(n,now){
 if(!n.due||n.deleted)return null
 if(!n.permanent)return n.due>now?n.due:null
 let t=n.due+(localDay(now)-localDay(n.due))*day
 if(t<=now)t+=day
 for(let i=0;i<=31;i++,t+=day)if(occurs(n,t))return t
 return null
}
export function eligible(p,n,at){
 if(n.deleted||n.by&&(!n.permanent||localDay(n.doneAt)===localDay(at)))return []
 const members=p.members.filter(id=>!p.scope?.[id])
 if(n.rotate&&members.length)return [members[((n.turn||0)%members.length)]]
 return p.members.filter(id=>(!p.scope?.[id]||p.scope[id]===n.id)&&(!n.to||n.to===id))
}
export async function schedule(page,key,at,generation=0,follow=false,recipient=null){
 const delaySeconds=Math.min(5*day,Math.max(1,Math.ceil(at-Date.now()/1000)))
 const bucket=Math.ceil(delaySeconds/day)
 await send('shared-reminders',{page,key,at,generation,follow,recipient},{delaySeconds,retentionSeconds:7*day,idempotencyKey:[key,at,generation,Number(follow),recipient,bucket].join('-')})
}
export async function migrate(data,me){
 let dirty=false
 for(const p of data.pages){
  if(!p.members.includes(me))continue
  const audience=[...p.members,...p.pending].filter(id=>id!==p.id)
  for(const n of p.notes){
   if(!n.due||n.deleted||n.remote||!(p.id===me&&data.users.find(u=>u.id===me)?.personal)&&!audience.some(id=>!p.scope?.[id]||p.scope[id]===n.id))continue
   const at=next(n,Date.now()/1000)
   if(!at)continue
   await schedule(p.id,n.id,at,n.generation)
   n.remote=true;dirty=true
  }
 }
 return dirty
}
