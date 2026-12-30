import React,{useEffect,useState} from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import BrowseItems from './pages/BrowseItems'
import ItemDetails from './pages/ItemDetails'
import ReportItem from './pages/ReportItem'

export default function App(){
 const [address,changeAddress]=useState(window.location.hash)
 useEffect(()=>{
   function sync(){changeAddress(window.location.hash);window.scrollTo(0,0)}
   window.addEventListener('hashchange',sync)
   return ()=>window.removeEventListener('hashchange',sync)
 },[])
 const [page,id]=(address.substring(1)||'home').split('/')
 let screen=<Dashboard/>
 if(page==='browse') screen=<BrowseItems/>
 if(page==='report') screen=<ReportItem/>
 if(page==='details' && id) screen=<ItemDetails id={id}/>
 return <>
   <Navbar page={page}/>
   <main key={address}>{screen}</main>
   <footer>AMAN · 2500320100156 · CSE 13</footer>
 </>
}
