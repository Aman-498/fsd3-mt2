import Item from '../models/Item.js'
import {validInput} from '../validate.js'

export async function browse(req,res){
  res.json(await Item.find().sort({createdAt:-1}).lean())
}
export async function add(req,res){
  if (!validInput(req.body)) return res.status(400).json({error:'Check the fields and date.'})
  const doc = new Item({...req.body,status:'Open'})
  await doc.save()
  res.status(201).json(doc)
}
export async function findReport(req,res,next){
  const item=await Item.findById(req.params.id)
  if (!item) return res.status(404).json({error:'Report unavailable.'})
  res.locals.item=item
  next()
}
export async function change(req,res){
  if (!validInput(req.body)) return res.status(400).json({error:'Invalid update.'})
  const item = res.locals.item
  item.set(req.body)
  await item.save()
  res.json(item)
}
export async function erase(req,res){
  await res.locals.item.deleteOne()
  res.sendStatus(204)
}
