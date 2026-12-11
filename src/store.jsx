import {createContext,useContext,useEffect,useState} from 'react'
import {PRODUCTS,ORDERS} from './data'
const C=createContext()
export const useStore=()=>useContext(C)
const ls=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}}
const useP=(k,d)=>{const s=useState(()=>ls(k,d));useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(s[0]))}catch{}},[k,s[0]]);return s}
export function Provider({children}){
 const [products,setProducts]=useP('vc_products',PRODUCTS)
 const [orders,setOrders]=useP('vc_orders',ORDERS)
 const [cart,setCart]=useP('vc_cart',[])
 const [user,setUser]=useP('vc_user',null)
 const [toast,setToast]=useState('')
 const say=m=>{setToast(m);setTimeout(()=>setToast(''),2200)}
 const add=(id,q=1)=>{const p=products.find(x=>x.id===id);if(!p||p.stock<1)return say('Out of stock')
  setCart(c=>c.find(i=>i.id===id)?c.map(i=>i.id===id?{...i,q:Math.min(i.q+q,p.stock)}:i):[...c,{id,q}]);say('Added to cart')}
 const setQty=(id,q)=>setCart(c=>q<1?c.filter(i=>i.id!==id):c.map(i=>i.id===id?{...i,q}:i))
 const lines=cart.map(i=>({...products.find(p=>p.id===i.id),q:i.q})).filter(l=>l.id)
 const subtotal=lines.reduce((s,l)=>s+l.price*l.q,0)
 const delivery=subtotal===0||subtotal>=999?0:59
 const place=f=>{const no='VC-'+(100000+Math.floor(Math.random()*899999))
  const o={...f,no,items:cart,total:subtotal+delivery,status:'Pending',date:new Date().toISOString().slice(0,10)}
  setOrders(x=>[o,...x]);setProducts(ps=>ps.map(p=>{const i=cart.find(c=>c.id===p.id);return i?{...p,stock:Math.max(0,p.stock-i.q)}:p}));setCart([]);return no}
 const reset=()=>{setProducts(PRODUCTS);setOrders(ORDERS);setCart([]);say('Demo data reset')}
 return <C.Provider value={{products,setProducts,orders,setOrders,cart,add,setQty,lines,subtotal,delivery,place,user,setUser,toast,say,reset}}>{children}{toast&&<div className="toast">{toast}</div>}</C.Provider>}
