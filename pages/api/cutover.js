import {read,write} from '../../nv/db.js'
import {schedule,next} from '../../nv/schedule.js'
import {ready} from '../../nv/apns.js'
import {digest} from '../../nv/identity.js'
export default async function cutover(req,res){
 if(req.method!=='POST'||typeof req.body?.key!=='string'||digest(req.body.key)!=='44a9d43e198324b034b0100bd3a1700d60bd1be833f2e3461a73defad470f077'||Date.now()>1798335702305)return res.status(403).end()
 if(!ready())return res.status(503).json({signing:false})
 const {data,version}=await read()
 if(String(version).startsWith('blob:'))return res.status(503).end()
 let scheduled=0
 for(const p of data.pages)for(const n of p.notes){
 if(!n.remote||n.deleted||n.movedToSaybir)continue
 const at=next(n,Date.now()/1000)
 if(!at)continue
 if(at-Date.now()/1000<120)return res.status(409).end()
 n.generation=(n.generation||0)+1
 await schedule(p.id,n.id,at,n.generation)
 n.movedToSaybir=true;scheduled++
 }
 if(scheduled)await write(data,version)
 res.json({scheduled,signing:true})
}
