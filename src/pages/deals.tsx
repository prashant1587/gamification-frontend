
import { useState } from 'react';
import api from '../api/axiosInstance';
import { Button, Input } from '../components/index';
import PageShell from '../components/page-shell';
export default function Deals(){
  const [name,setName]=useState('New Opportunity');
  const [amount,setAmount]=useState(10000);
  const [message,setMessage]=useState('');
  const register = async ()=>{
    await api.post('/deals/register',{ name, amount });
    setMessage('Deal registered (points awarded)!');
  };
  return (<PageShell title="Deals"><div>
    <h2>Deal Registration</h2>
    <Input placeholder="Deal name" value={name} onChange={e=>setName(e.target.value)}/>
    <Input type="number" value={amount} onChange={e=>setAmount(+e.target.value)}/>
    <Button onClick={register}>Register Deal</Button>
    {message && <div>{message}</div>}
  </div></PageShell>);
}