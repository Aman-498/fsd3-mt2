import {Router} from 'express'
import {overview} from '../controllers/dashboard.controller.js'
const dashboard=Router()
dashboard.get('/',overview)
export default dashboard
