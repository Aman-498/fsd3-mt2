import {api,reports} from './item.service'
export async function loadHome(){
  const [totals,rows]=await Promise.all([api('/dashboard'),reports.all()])
  return {totals,recent:rows.slice(0,5)}
}
