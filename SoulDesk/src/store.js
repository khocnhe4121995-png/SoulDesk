import { DatabaseSync } from 'node:sqlite'

function field(value) {
  if(typeof value !== 'string' || !value.trim() || value.length>60) throw Error('Tên không hợp lệ')
  return value.trim()
}
export function openStore(file) {
  const db = new DatabaseSync(file)
  db.exec('CREATE TABLE IF NOT EXISTS roster(id INTEGER PRIMARY KEY, name TEXT, server TEXT, team TEXT, level INTEGER, UNIQUE(name,server))')
  const insert=db.prepare('INSERT INTO roster(name,server,team,level) VALUES(?,?,?,?)')
  return {
    list:()=>db.prepare('SELECT * FROM roster ORDER BY id DESC').all(),
    add(rows) {
      if(!Array.isArray(rows)||!rows.length) throw Error('Danh sách trống')
      db.exec('BEGIN')
      try {
        for(const row of rows) {
          const level=row.level
          if(!Number.isSafeInteger(level)||level<1||level>999) throw Error('Cấp không hợp lệ')
          insert.run(field(row.name),field(row.server),field(row.team),level)
        }
        db.exec('COMMIT')
      } catch(err) {db.exec('ROLLBACK'); throw err}
    },
    close:()=>db.close()
  }
}
