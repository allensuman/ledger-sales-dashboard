import {ResponsiveContainer,ComposedChart,Bar,Line,XAxis,YAxis,Tooltip,CartesianGrid} from 'recharts'
export type Point={month:string,units:number}
export default function Chart({rows,line}:{rows:Point[],line:boolean}){
 if(!rows.length)return <p className="py-24 text-center">No months match. Lower the minimum units.</p>
 return <ResponsiveContainer width="100%" height={310}>
 <ComposedChart data={rows} margin={{top:20,right:16,left:0,bottom:0}}>
 <CartesianGrid vertical={false} stroke="#e6edef"/>
 <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} fontSize={12}/>
 <YAxis tickFormatter={v=>v/1000+'k'} tickLine={false} axisLine={false} fontSize={12}/>
 <Tooltip formatter={v=>[Number(v).toLocaleString('en-US'),'Units sold']} cursor={{fill:'#eff9f6'}}/>
 {line?<Line dataKey="units" type="monotone" stroke="#087f73" strokeWidth={3}/>:<Bar dataKey="units" fill="#098575" radius={[6,6,0,0]} maxBarSize={52}/>}
 </ComposedChart></ResponsiveContainer>
}
