
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { Button } from '../components';
import PageShell from '../components/page-shell';
export default function Rewards(){
  const [items,setItems]=useState([]); const [msg,setMsg]=useState('');
  useEffect(()=>{ api.get('/rewards/catalog').then(r=>setItems(r.data)); },[]);
  const redeem=async(id)=>{ await api.post(`/rewards/redeem/${id}`); setMsg('Redeemed! (check admin for fulfillment)'); };
  return (<PageShell title="Rewards"><div>
    <h2>Rewards</h2>
    <ul>{items.map(i=>(
      <li key={i._id}>{i.title} — {i.pointCost} pts <Button onClick={()=>redeem(i._id)}>Redeem</Button></li>
    ))}</ul>
    {msg && <div>{msg}</div>}
  </div></PageShell>);
}