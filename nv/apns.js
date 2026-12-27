import {connect} from 'node:http2'
import {sign} from 'node:crypto'
const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url')
function jwt(prod){
 const kid=prod?'ZN3TMR6PQB':'57T3XH59WL'
 const data=encode({alg:'ES256',kid})+'.'+encode({iss:'42Q529H9R4',iat:Math.floor(Date.now()/1000)})
 return data+'.'+sign('sha256',Buffer.from(data),{key:process.env['APNS_'+kid],dsaEncoding:'ieee-p1363'}).toString('base64url')
}
export function ready(){try{return !!jwt(true)&&!!jwt(false)}catch{return false}}
export async function notify(user,page,invite,single,alarm){
 if(!user.device)return 'no-device'
 const prod=user.production===true
 const note=!!alarm||single==='note'
 return new Promise(resolve=>{
 const client=connect(prod?'https://api.push.apple.com':'https://api.sandbox.push.apple.com')
 const timer=setTimeout(()=>finish('timeout'),4500)
 function finish(result){clearTimeout(timer);client.destroy();resolve(result)}
 client.on('error',()=>finish('connection'))
 const request=client.request({':method':'POST',':path':'/3/device/'+user.device,'apns-topic':'com.saybir.notunvar','apns-push-type':'alert','apns-priority':'10','apns-expiration':String(Math.floor(Date.now()/1000)+(alarm?60:86400)),'apns-collapse-id':invite,authorization:'bearer '+jwt(prod)})
 let status,body=''
 request.on('response',h=>status=h[':status'])
 request.on('data',d=>body+=d)
 request.on('error',()=>finish('network'))
 request.on('end',()=>{if(status!==200)console.warn('APNs',status,body.slice(0,100));finish(status===200?'accepted':status===410||body.includes('BadDeviceToken')?'invalid':'failed')})
 request.end(JSON.stringify({aps:{alert:alarm?{title:alarm.author+' • Notun Var',body:alarm.title}:{title:'Notun Var',body:note?'Ortak sayfanda yeni bir not var.':single?'Yeni bir not davetin var.':'Yeni bir ortak sayfa davetin var.'},sound:'default',category:alarm?'ALARM':note?'NOTE':'INVITE'},page,key:alarm?.id,revision:alarm?.revision??0,slot:alarm?.slot,invite:note?undefined:invite}))
 })
}
