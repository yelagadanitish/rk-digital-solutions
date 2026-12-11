import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useStore} from '../store'
import {CATS,STATUSES,inr} from '../data'
const EMO=['💊','🌡️','🩺','🧴','🍵','🥛','🧼','🌿','🧰','🪥','☀️','❤️'],COL=['#d7f3ee','#fdf1d6','#e3f5dc','#fde4ea','#dff1fb','#f3eadb']
const blank={name:'',cat:CATS[0],price:'',mrp:'',stock:'',emoji:'💊',color:COL[0],desc:'',specs:[]}
export default function Admin(){
 const {products,setProducts,orders,setOrders,reset,say}=useStore();const [tab,setTab]=useState('overview');const [menu,setMenu]=useState(false)
 const revenue=orders.filter(o=>o.status!=='Cancelled').reduce((s,o)=>s+o.total,0),pending=orders.filter(o=>o.status==='Pending').length
 const T=[['overview','📊','Overview'],['products','📦','Products'],['orders','🧾','Orders']]
 return <div className="admin"><aside className={menu?'open':''}><div className="alogo">🌿 VitaCare<small>Admin</small></div>{T.map(([k,i,l])=><button key={k} className={tab===k?'on':''} onClick={()=>{setTab(k);setMenu(false)}}>{i} {l}</button>)}<Link to="/healthcare-store">↗ View store</Link><Link to="/">← Agency site</Link></aside>
 <div className="amain"><header className="atop"><button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>☰</button><h3>{T.find(t=>t[0]===tab)[2]}</h3><div><span className="demo">Demo data</span><button className="sbtn o" onClick={()=>confirm('Reset all demo data?')&&reset()}>Reset demo</button></div></header>
 {tab==='overview'&&<Overview {...{orders,products,revenue,pending}}/>}{tab==='products'&&<Products {...{products,setProducts,say}}/>}{tab==='orders'&&<Orders {...{orders,setOrders,products,say}}/>}</div></div>}
function Overview({orders,products,revenue,pending}){
 const days=[...new Set(orders.map(o=>o.date))].sort().slice(-7),sales=days.map(d=>orders.filter(o=>o.date===d&&o.status!=='Cancelled').reduce((s,o)=>s+o.total,0)),cnt=days.map(d=>orders.filter(o=>o.date===d).length)
 const sold={};orders.forEach(o=>o.status!=='Cancelled'&&o.items.forEach(i=>sold[i.id]=(sold[i.id]||0)+i.q))
 const best=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,q])=>[products.find(p=>p.id===+id),q]).filter(x=>x[0])
 const Bars=({d,l,f})=>{const m=Math.max(...d,1);return <div className="chart">{d.map((v,i)=><div key={i}><s style={{height:Math.max(4,v/m*100)+'%'}} title={f(v)}/><small>{l[i].slice(5)}</small></div>)}</div>}
 return <div className="acont"><div className="kpis">{[['Total orders',orders.length],['Revenue (demo)',inr(revenue)],['Products',products.length],['Pending orders',pending]].map(([l,v])=><div className="kpi" key={l}><small>{l}</small><b>{v}</b></div>)}</div>
 <div className="two"><div className="card2"><h4>Sales (₹) by day</h4><Bars d={sales} l={days} f={inr}/></div><div className="card2"><h4>Orders by day</h4><Bars d={cnt} l={days} f={String}/></div></div>
 <div className="two"><div className="card2"><h4>Best-selling products</h4>{best.length?best.map(([p,q])=><div className="ord" key={p.id}><span>{p.emoji} {p.name}</span><b>{q} sold</b></div>):<p>No sales yet.</p>}</div>
 <div className="card2"><h4>Recent orders</h4>{orders.slice(0,5).map(o=><div className="ord" key={o.no}><div><b>{o.no}</b><small>{o.name}</small></div><div><b>{inr(o.total)}</b><span className={'st '+o.status}>{o.status}</span></div></div>)}</div></div></div>}
function Products({products,setProducts,say}){
 const [ed,setEd]=useState(null),[err,setErr]=useState('');const [q,setQ]=useState('')
 const save=e=>{e.preventDefault();const p=ed;if(!p.name.trim()||!(+p.price>0)||p.stock===''||+p.stock<0)return setErr('Enter a name, a price above 0 and a stock quantity.')
  const rec={...p,price:+p.price,mrp:+p.mrp||+p.price,stock:+p.stock,specs:Array.isArray(p.specs)?p.specs:[]}
  if(p.id)setProducts(ps=>ps.map(x=>x.id===p.id?rec:x));else setProducts(ps=>[...ps,{...rec,id:Math.max(0,...ps.map(x=>x.id))+1}]);say('Product saved');setEd(null);setErr('')}
 const L=products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()))
 return <div className="acont"><div className="bar2"><input placeholder="Search products" value={q} onChange={e=>setQ(e.target.value)}/><button className="sbtn" onClick={()=>{setEd({...blank});setErr('')}}>+ Add product</button></div>
 <div className="tw"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th/></tr></thead><tbody>{L.map(p=><tr key={p.id}><td>{p.emoji} {p.name}</td><td>{p.cat}</td><td>{inr(p.price)}</td><td className={p.stock<20?'low':''}>{p.stock}</td><td><button className="lk" onClick={()=>{setEd({...p});setErr('')}}>Edit</button><button className="lk d" onClick={()=>confirm('Delete '+p.name+'?')&&(setProducts(ps=>ps.filter(x=>x.id!==p.id)),say('Product deleted'))}>Delete</button></td></tr>)}</tbody></table>{!L.length&&<div className="empty">No products found.</div>}</div>
 {ed&&<div className="modal" onClick={()=>setEd(null)}><form className="cf mbox" noValidate onClick={e=>e.stopPropagation()} onSubmit={save}><h3 className="full">{ed.id?'Edit product':'Add product'}</h3>
 <label className="full">Name<input value={ed.name} onChange={e=>setEd({...ed,name:e.target.value})}/></label>
 <label>Category<select value={ed.cat} onChange={e=>setEd({...ed,cat:e.target.value})}>{CATS.map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Stock<input type="number" min="0" value={ed.stock} onChange={e=>setEd({...ed,stock:e.target.value})}/></label>
 <label>Price (₹)<input type="number" min="1" value={ed.price} onChange={e=>setEd({...ed,price:e.target.value})}/></label>
 <label>MRP (₹)<input type="number" min="1" value={ed.mrp} onChange={e=>setEd({...ed,mrp:e.target.value})}/></label>
 <label className="full">Image (select an icon)<div className="pick">{EMO.map(m=><button type="button" key={m} className={ed.emoji===m?'on':''} onClick={()=>setEd({...ed,emoji:m})}>{m}</button>)}</div><div className="pick">{COL.map(c=><button type="button" aria-label={c} key={c} className={ed.color===c?'on':''} style={{background:c}} onClick={()=>setEd({...ed,color:c})}/>)}</div></label>
 <label className="full">Description<textarea rows="3" value={ed.desc} onChange={e=>setEd({...ed,desc:e.target.value})}/></label>
 {err&&<em className="full">{err}</em>}<div className="row full"><button className="sbtn">Save product</button><button type="button" className="sbtn o" onClick={()=>setEd(null)}>Cancel</button></div></form></div>}</div>}
function Orders({orders,setOrders,products,say}){
 const [q,setQ]=useState(''),[s,setS]=useState('All'),[sel,setSel]=useState(null)
 const L=orders.filter(o=>(s==='All'||o.status===s)&&(o.no+o.name+o.city).toLowerCase().includes(q.toLowerCase()))
 const upd=(no,st)=>{setOrders(os=>os.map(o=>o.no===no?{...o,status:st}:o));say('Order status updated')}
 const cur=orders.find(o=>o.no===sel)
 return <div className="acont"><div className="bar2"><input placeholder="Search by order, name or city" value={q} onChange={e=>setQ(e.target.value)}/><select aria-label="Filter status" value={s} onChange={e=>setS(e.target.value)}>{['All',...STATUSES].map(x=><option key={x}>{x}</option>)}</select></div>
 <div className="tw"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th/></tr></thead><tbody>{L.map(o=><tr key={o.no}><td>{o.no}</td><td>{o.name}<small>{o.city}</small></td><td>{o.date}</td><td>{inr(o.total)}</td><td><select className={'st '+o.status} value={o.status} onChange={e=>upd(o.no,e.target.value)}>{STATUSES.map(x=><option key={x}>{x}</option>)}</select></td><td><button className="lk" onClick={()=>setSel(o.no)}>View</button></td></tr>)}</tbody></table>{!L.length&&<div className="empty">No orders match your filters.</div>}</div>
 {cur&&<div className="modal" onClick={()=>setSel(null)}><div className="mbox" onClick={e=>e.stopPropagation()}><h3>{cur.no}</h3><p><b>{cur.name}</b><br/>{cur.phone} · {cur.email}<br/>{cur.address}, {cur.city}, {cur.state} {cur.pin}</p><h4>Items</h4>{cur.items.map(i=>{const p=products.find(x=>x.id===i.id);return <div className="ord" key={i.id}><span>{p?`${p.emoji} ${p.name}`:'Removed product'} × {i.q}</span><b>{p?inr(p.price*i.q):''}</b></div>})}<p className="tot">Total <b>{inr(cur.total)}</b></p><button className="sbtn o" onClick={()=>setSel(null)}>Close</button></div></div>}</div>}
