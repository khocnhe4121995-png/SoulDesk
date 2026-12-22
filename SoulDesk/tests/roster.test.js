import test from 'node:test'
import assert from 'node:assert/strict'
import {openStore} from '../src/store.js'
import {makeServer} from '../src/server.js'
import {once} from 'node:events'
const a={name:'Mẫu',team:'A',server:'S1',level:5}
test('101 records, duplicates and rollback',()=>{
 const db=openStore(':memory:')
 db.add(Array.from({length:101},(_,i)=>({...a,name:'A'+i})))
 assert.throws(()=>db.add([a,a]))
 assert.throws(()=>db.add([{...a,level:-1}]))
 assert.equal(db.list().length,101)
 db.close()
})
test('local API, origin checks and disconnected status',{skip:process.env.SOUL_OFFLINE==='1'},async t=>{
 const db=openStore(':memory:'),app=makeServer(db,'127.0.0.1:18771')
 app.listen(18771,'127.0.0.1');await once(app,'listening')
 t.after(()=>{app.close();db.close()})
 const url='http://127.0.0.1:18771'
 const post=origin=>fetch(url+'/roster',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify([a])})
 assert.equal((await post('https://example.org')).status,403)
 assert.equal((await post(url)).status,201)
 assert.equal((await (await fetch(url+'/roster')).json()).length,1)
 assert.equal((await (await fetch(url+'/status')).json()).connection,'UNCONFIGURED')
 assert.match(await (await fetch(url)).text(),/Chưa kết nối game/)
})
