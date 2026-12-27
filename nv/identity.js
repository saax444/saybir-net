import {createHash} from 'node:crypto'
import {createRemoteJWKSet,jwtVerify} from 'jose'
import {SignedDataVerifier,Environment} from '@apple/app-store-server-library'
import {readFileSync} from 'node:fs'
const audience='com.saybir.notunvar'
const issuer='https://appleid.apple.com'
const keys=createRemoteJWKSet(new URL(issuer+'/auth/keys'))
export const digest=value=>createHash('sha256').update(value).digest('hex')
export async function proof(body,token){
 if(body.op==='apple'){
  const {payload}=await jwtVerify(body.identity,keys,{issuer,audience,algorithms:['RS256'],maxTokenAge:'5m',requiredClaims:['sub','exp','nonce']})
  if(payload.nonce!==digest(token))throw Error('nonce')
  return {subject:digest(payload.sub),once:digest(body.identity)}
 }
 if(body.op==='purchase'){
  const sandbox=process.env.STORE_SANDBOX==='1'||body.sandboxPurchase===true
  const verifier=new SignedDataVerifier([readFileSync(new URL('./AppleRootCA-G3.cer',import.meta.url))],true,sandbox?Environment.SANDBOX:Environment.PRODUCTION,audience,Number(process.env.APP_APPLE_ID)||6851546660)
  const tx=await verifier.verifyAndDecodeTransaction(body.transaction)
  if(![audience+'.pro.monthly',audience+'.pro.yearly'].includes(tx.productId)||!tx.appAccountToken||!tx.expiresDate||tx.revocationDate||tx.expiresDate<=Date.now())throw Error('purchase')
  return {tx,sandbox}
 }
 return {}
}
