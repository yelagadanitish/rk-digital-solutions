import {Routes,Route,Navigate} from 'react-router-dom'
import Agency from './pages/Agency'
import {StoreLayout,Home,Shop,Product,Cart,Checkout,Confirm,Account} from './pages/Store'
import Admin from './pages/Admin'
import {PHONE} from './data'
export default function App(){return <>
<Routes><Route path="/" element={<Agency/>}/>
<Route path="/healthcare-store" element={<StoreLayout/>}>
<Route index element={<Home/>}/><Route path="shop" element={<Shop/>}/><Route path="product/:id" element={<Product/>}/>
<Route path="cart" element={<Cart/>}/><Route path="checkout" element={<Checkout/>}/><Route path="order/:no" element={<Confirm/>}/><Route path="account" element={<Account/>}/></Route>
<Route path="/admin" element={<Admin/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes>
<a className="wa" aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hi RK Digital Solutions, I would like to discuss a website for my business.')}`}>💬</a></>}
