import express from 'express'
import {fileURLToPath} from 'node:url'
import {openDatabase} from './config/db.js'
import dashboard from './routes/dashboard.routes.js'
import items from './routes/item.routes.js'

const server=express()
server.disable('x-powered-by')
server.use('/api',express.json({limit:'24kb'}))
server.use('/api/items',items)
server.use('/api/dashboard',dashboard)
server.use(express.static(fileURLToPath(new URL('../frontend/dist',import.meta.url))))
server.use((req,res)=>res.status(404).json({error:'Page not found.'}))
server.use((err,req,res,next)=>{
  if(err.name==='ValidationError') return res.status(400).json({error:'Check '+Object.keys(err.errors).join(', ')+'.'})
  if(err.name==='CastError'||err.status===400) return res.status(400).json({error:'Invalid ID or request.'})
  res.status(err.status===413?413:500).json({error:'Could not complete the request.'})
})
try {
  await openDatabase()
  server.listen(Number(process.env.PORT||5000),'0.0.0.0',()=>console.log('Campus Desk ready'))
}catch{
  console.error('Check the MongoDB connection and server settings.')
  process.exit(1)
}
