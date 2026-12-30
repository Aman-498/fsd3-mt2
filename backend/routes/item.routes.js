import {Router} from 'express'
import {browse,add,findReport,change,erase} from '../controllers/item.controller.js'
const items=Router()
items.get('/',browse)
items.post('/',add)
items.route('/:id').all(findReport).get((req,res)=>res.json(res.locals.item)).put(change).delete(erase)
export default items
