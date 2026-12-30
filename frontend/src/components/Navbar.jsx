import React from 'react'
export default function Navbar({page}){
  return <header><nav>
    <a className="logo" href="#home"><img width="40" src="/pin.svg" alt=""/>Campus Lost &amp; Found</a>
    <a href="#home" aria-current={page==='home'?'page':undefined}>Dashboard</a>
    <a href="#browse" aria-current={page==='browse'?'page':undefined}>Browse items</a>
    <a href="#report" className="action">+ Report item</a>
  </nav></header>
}
