export async function api(path,method='GET',body){
  const response=await fetch((import.meta.env.VITE_API_BASE||'/api')+path,{
    method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  })
  if(response.status===204) return
  const value=await response.json().catch(()=>null)
  if(!response.ok||!value) throw Error(value?.error||'Unable to reach the server.')
  return value
}
export const reports={
  all:()=>api('/items'),
  one:id=>api('/items/'+id),
  save:(data,id)=>id?api('/items/'+id,'PUT',data):api('/items','POST',data),
  remove:id=>api('/items/'+id,'DELETE')
}
