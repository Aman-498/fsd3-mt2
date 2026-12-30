import React,{useState} from 'react'
import Load from '../components/Load'
import ItemList from '../components/ItemList'
import {groups} from '../components/ItemForm'
import {reports} from '../services/item.service'

export default function BrowseItems(){
 const [text,setText]=useState('')
 const [filters,apply]=useState({})
 const options={reportType:['Lost','Found'],category:groups,status:['Open','Claimed','Returned']}
 const labels={reportType:'All types',category:'All categories',status:'All statuses'}
 function matches(row){
   const haystack=[row.itemName,row.location,row.description].join(' ').toLowerCase()
   return text.trim().toLowerCase().split(/\s+/).every(term=>haystack.includes(term)) &&
     Object.entries(filters).every(([key,value])=>!value||row[key]===value)
 }
 return <>
  <h1>Browse items</h1>
  <div className="filters">
   <input type="search" placeholder="Search by item or location" aria-label="Search by item or location" value={text} onChange={e=>setText(e.target.value)}/>
   {Object.entries(options).map(([key,values])=><select key={key} aria-label={labels[key]} value={filters[key]||''} onChange={e=>apply({...filters,[key]:e.target.value})}>
    <option value="">{labels[key]}</option>{values.map(v=><option key={v}>{v}</option>)}
   </select>)}
  </div>
  <Load read={reports.all}>{data=>{
    const rows=data.filter(matches)
    return <><div className="line"><p role="status">{rows.length} of {data.length} reports</p>
    <button className="soft" onClick={()=>{apply({});setText('')}}>Clear filters</button></div>
    <ItemList rows={rows}/></>
  }}</Load>
 </>
}
