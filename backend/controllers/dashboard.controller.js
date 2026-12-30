import Item from '../models/Item.js'
const count = (field,label)=>({$sum:{$cond:[{$eq:['$'+field,label]},1,0]}})
export async function overview(req,res){
  const [summary]=await Item.aggregate([
    {$group:{_id:null,total:{$sum:1},lost:count('reportType','Lost'),found:count('reportType','Found'),
      open:count('status','Open'),returned:count('status','Returned')}},
    {$project:{_id:0}}
  ])
  res.json(summary ?? {total:0,lost:0,found:0,open:0,returned:0})
}
