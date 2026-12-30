import React from 'react'
import StatusBadge from './StatusBadge'
export default function ItemList({rows}){
 if(!rows.length) return <div className="card empty">No reports to show. <a href="#report">Report an item →</a></div>
 return <section className="card rows">{rows.map(row=>
   <a className="entry" key={row._id} href={'#details/'+row._id}>
    <strong className={row.reportType}>{row.reportType}</strong>
    <div>{row.itemName}<small>{row.location} · {row.category}</small></div>
    <time>{row.reportDate.substring(0,10)}</time><StatusBadge value={row.status}/>
   </a>)}</section>
}
