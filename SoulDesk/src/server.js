import { createServer } from 'node:http'
import { mkdirSync, readFileSync } from 'node:fs'
import { openStore } from './store.js'
import { pathToFileURL } from 'node:url'

const ui=readFileSync(new URL('index.html',import.meta.url))
export function makeServer(store,host) {
  return createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Frame-Options','DENY')
    res.setHeader('Content-Type','application/json; charset=utf-8')
    const send=(code,data)=>{res.writeHead(code);res.end(JSON.stringify(data))}
    if(req.headers.host!==host) return send(403,{error:'Sai máy chủ'})
    if(req.method==='GET' && req.url==='/'){
      res.setHeader('Content-Type','text/html; charset=utf-8')
      return res.end(ui)
    }
    if(req.url==='/status'&&req.method==='GET')return send(200,{connection:'UNCONFIGURED',source:'manual',capabilities:[]})
    if(req.url!=='/roster')return send(404,{error:'Không tìm thấy'})
    if(req.method==='GET')return send(200,store.list())
    if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return send(403,{error:'Yêu cầu bị từ chối'})
    try {
      req.setEncoding('utf8')
      let body=''
      for await(const part of req){body+=part;if(body.length>2000000)return send(413,{error:'Hãy chia nhỏ tệp'})}
      store.add(JSON.parse(body))
      send(201,{ok:true})
    } catch(e){send(400,{error:e.message.includes('UNIQUE')?'Trùng tên trong cùng máy chủ. Đã hủy toàn bộ lần nhập.':'Kiểm tra tên, máy chủ, đội và cấp 1–999.'})}
  })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) {
  const dir=new URL('../data/',import.meta.url)
  mkdirSync(dir,{recursive:true})
  const store=openStore(new URL('roster.sqlite',dir))
  makeServer(store,'127.0.0.1:18770').listen(18770,'127.0.0.1',()=>console.log('http://127.0.0.1:18770'))
}
