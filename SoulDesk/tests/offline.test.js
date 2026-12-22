import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {Readable} from 'node:stream'
import {openStore} from '../src/store.js'
import {makeServer} from '../src/server.js'
test('save and reopen SQLite',()=>{
 const folder=mkdtempSync(join(tmpdir(),'soul-check-'))
 const path=join(folder,'test.sqlite')
 let db=openStore(path)
 try{
  db.add([{name:'Test',team:'A',server:'S1',level:7}])
  db.close()
  db=openStore(path)
  assert.equal(db.list()[0].level,7)
 }finally{db.close();rmSync(path);rmdirSync(folder)}
})
test('routes with in-process requests',async t=>{
 const db=openStore(':memory:'),host='127.0.0.1:18770'
 t.after(()=>db.close())
 const handle=makeServer(db,host).listeners('request')[0]
 async function call(url,method='GET',origin='http://'+host){
  const req=Object.assign(Readable.from([JSON.stringify([{name:'Test',team:'A',server:'S1',level:7}])]),{url,method,headers:{host,origin,'content-type':'application/json'}})
  const res={status:200,setHeader(){},writeHead(s){this.status=s},end(value){this.body=value.toString()}}
  await handle(req,res)
  return res
 }
 assert.equal((await call('/roster','POST','https://example.org')).status,403)
 assert.equal((await call('/roster','POST')).status,201)
 assert.equal(JSON.parse((await call('/roster')).body).length,1)
 assert.equal(JSON.parse((await call('/status')).body).connection,'UNCONFIGURED')
 const html=(await call('/')).body
 assert.match(html,/Chưa kết nối game/)
 new Function(html.split('<script>')[1].split('</script>')[0])
})
