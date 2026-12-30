import React from 'react'
import {loadHome} from '../services/dashboard.service'
import Load from '../components/Load'
import ItemList from '../components/ItemList'
export default function Dashboard(){
 return <>
  <section className="hero">
    <small>ABES ENGINEERING COLLEGE</small>
    <h1>Lost something?</h1>
    <p>Search campus reports or help a classmate find a missing item.</p>
    <a className="action" href="#browse">Browse items →</a>
  </section>
  <Load read={loadHome}>{({totals,recent})=><>
    <dl className="tiles">{Object.entries({total:'Total reports',lost:'Lost',found:'Found',open:'Open',returned:'Returned'}).map(([key,title])=>
      <div className="card" key={key}><dt>{title}</dt><dd>{totals[key]}</dd></div>)}</dl>
    <div className="line"><h2>Recent reports</h2><a href="#browse">View all →</a></div>
    <ItemList rows={recent}/>
  </>}</Load>
 </>
}
