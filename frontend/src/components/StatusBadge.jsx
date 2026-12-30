import React from 'react'
export default function StatusBadge({value}){
  return <span className={'tag '+value}>{value}</span>
}
