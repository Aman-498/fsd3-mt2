const keys = new Set('itemName description location reportType category reportDate studentName contactEmail rollNumber status'.split(' '))
export function validInput(data){
  if(!data || typeof data !== 'object' || Array.isArray(data) || !Object.keys(data).length) return false
  for(const [key,value] of Object.entries(data)){
    if(!keys.has(key) || typeof value!=='string' || !value.trim()) return false
    if(key==='reportDate'){
      const time=Date.parse(value)
      if(!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(time) ||
        new Date(time).toISOString().slice(0,10)!==value) return false
    }
  }
  return true
}
