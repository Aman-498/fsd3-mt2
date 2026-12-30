import mongoose from 'mongoose'
import {spawn} from 'node:child_process'
import {mkdtemp} from 'node:fs/promises'
import {once} from 'node:events'

export async function openDatabase(){
  const uri = process.env.MONGODB_URI
  if (!uri && process.env.LOCAL_DEMO === 'yes') {
    const path = await mkdtemp('/tmp/desk-')
    const child = spawn('mongod', [
      '--dbpath',path,'--bind_ip','127.0.0.1','--quiet',
      '--wiredTigerCacheSizeGB','0.25','--logpath',path+'/mongo.log'
    ])
    await once(child,'spawn')
    process.once('SIGTERM',()=>child.kill('SIGTERM'))
    child.once('exit',code=>process.exit(code ?? 1))
  }
  await mongoose.connect(uri || 'mongodb://127.0.0.1:27017',{
    dbName:'CampusLostFoundDB',serverSelectionTimeoutMS:20000
  })
}
