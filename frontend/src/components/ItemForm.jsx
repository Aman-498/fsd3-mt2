import React,{useState} from 'react'
import {reports} from '../services/item.service'
export const groups=['Electronics','ID Card','Books','Bags','Accessories','Other']
export const inputs=[
 ['reportType','Report type',['Lost','Found']],['category','Category',groups],
 ['itemName','Item name','text',90],['location','Location','text',120],
 ['description','Description','textarea',1200],['reportDate','Report date','date'],
 ['studentName','Student name','text',80],['rollNumber','Roll number','text',30],
 ['contactEmail','Contact email','email',254]
]
export default function ItemForm({initial={},close}){
 const [saving,setSaving]=useState(false)
 const [problem,setProblem]=useState('')
 async function submit(event){
   event.preventDefault()
   const form=event.currentTarget
   const details={}
   for(const [name,title] of inputs){
     const field=form.elements.namedItem(name)
     details[name]=field.value.trim()
     if(!details[name]){field.focus();setProblem('Please enter '+title.toLowerCase()+'.');return}
   }
   setSaving(true)
   try{
     const saved=await reports.save(details,initial._id)
     if(close) close(saved)
     else window.location.hash='details/'+saved._id
   }catch(error){setProblem(error.message)}
   finally{setSaving(false)}
 }
 return <form className="card split" onSubmit={submit}>
   {inputs.map(([name,title,kind,max])=>{
     const settings={name,defaultValue:name==='reportDate'?initial[name]?.substring(0,10):initial[name],required:true,maxLength:max}
     return <label key={name} className={kind==='textarea'?'wide':''}>{title}
       {Array.isArray(kind)?<select {...settings}><option value="">Choose one</option>{kind.map(v=><option key={v}>{v}</option>)}</select>
        :kind==='textarea'?<textarea rows={3} {...settings}/>:<input type={kind} {...settings}/>}
     </label>
   })}
   {problem&&<p className="wide" role="alert">{problem}</p>}
   <div className="wide actions"><button disabled={saving}>{saving?'Saving…':close?'Save changes':'Submit report'}</button>
    {close&&<button type="button" disabled={saving} className="soft" onClick={()=>close(initial)}>Cancel</button>}</div>
 </form>
}
