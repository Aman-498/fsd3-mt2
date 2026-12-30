import React,{useState,useCallback} from 'react'
import {reports} from '../services/item.service'
import Load from '../components/Load'
import ItemForm,{inputs} from '../components/ItemForm'
import StatusBadge from '../components/StatusBadge'

function Record({original}){
 const [row,replace]=useState(original)
 const [editing,edit]=useState(false)
 const [busy,disable]=useState(false)
 const [error,show]=useState('')
 async function act(status){
   if(!status&&!window.confirm('Delete this report permanently?'))return
   disable(true)
   show('')
   try{
     if(status)replace(await reports.save({status},row._id))
     else{await reports.remove(row._id);window.location.hash='browse'}
   }catch(e){show(e.message)}
   finally{disable(false)}
 }
 if(editing)return <><h1>Edit report</h1><ItemForm initial={row} close={next=>{replace(next);edit(false)}}/></>
 return <>
   <h1>{row.itemName}</h1>
   <article className="card">
    <StatusBadge value={row.status}/>
    <dl className="split">{inputs.filter(([key])=>key!=='itemName').map(([key,title])=>
      <div key={key}><dt>{title}</dt><dd>{key==='reportDate'?row[key].slice(0,10):row[key]}</dd></div>)}</dl>
    <fieldset className="actions" disabled={busy}>
      {['Claimed','Returned','Open'].filter(v=>v!==row.status).map(v=><button key={v} onClick={()=>act(v)}>{v==='Open'?'Reopen':'Mark '+v.toLowerCase()}</button>)}
      <button className="soft" onClick={()=>edit(true)}>Edit</button>
      <button className="delete" onClick={()=>act()}>Delete</button>
    </fieldset>
    {error&&<p role="alert">{error}</p>}
   </article>
 </>
}
export default function ItemDetails({id}){
 const read=useCallback(()=>reports.one(id),[id])
 return <><a href="#browse">← Browse items</a><Load read={read}>{item=><Record original={item}/>}</Load></>
}
