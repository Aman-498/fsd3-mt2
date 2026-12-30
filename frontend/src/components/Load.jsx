import React,{useState,useEffect} from 'react'
export default function Load({read,children}){
 const [result,setResult]=useState(null)
 const [message,setMessage]=useState('')
 const [attempt,retry]=useState(0)
 useEffect(()=>{
   let active=true
   read().then(data=>{if(active)setResult(data)}).catch(e=>{if(active)setMessage(e.message)})
   return ()=>{active=false}
 },[attempt,read])
 if(message) return <p role="alert">{message} <button onClick={()=>{setMessage('');retry(attempt+1)}}>Retry</button></p>
 return result ? children(result) : <p role="status">Loading reports…</p>
}
