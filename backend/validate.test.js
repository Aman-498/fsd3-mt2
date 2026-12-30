import test from 'node:test'
import assert from 'node:assert/strict'
import {validInput} from './validate.js'
test('valid report fields and partial changes',()=>{
 assert.ok(validInput({itemName:'Notebook',reportDate:'2024-02-29'}))
 assert.ok(validInput({status:'Returned'}))
})
test('invalid dates and unsafe fields',()=>{
 for(const record of [{reportDate:'2025-02-29'},{rollNumber:' '},{status:1},{unknown:'a'},{},null])
   assert.equal(validInput(record),false)
})
