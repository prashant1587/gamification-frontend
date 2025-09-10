
import { useState } from 'react';
import api from '../api/axiosInstance';
import { Button, Input } from '../components';
import PageShell from '../components/page-shell';
export default function Signup(){
  const [form,setForm]=useState({email:'',password:'',name:'',partnerOrgName:'',partnerType:'Reseller'});
  const [error,setError]=useState('');
  const submit=async(e)=>{ e.preventDefault();
    try{
      const { data } = await api.post('/auth/signup', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ role: data.user.role }));
      window.location.href = '/';
    }catch(e){ setError(e?.response?.data?.message || 'Signup failed'); }
  };
  return (<PageShell title="Signup"><form onSubmit={submit}>
    <h2>Signup</h2>
    {error && <div style={{color:'red'}}>{error}</div>}
    <Input placeholder="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
    <Input placeholder="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <Input placeholder="password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
    <Input placeholder="Partner Org" value={form.partnerOrgName} onChange={e=>setForm({...form,partnerOrgName:e.target.value})}/>
    <select value={form.partnerType} onChange={e=>setForm({...form,partnerType:e.target.value})}>
      <option>Reseller</option><option>MSP</option><option>VAR</option>
    </select>
    <Button>Create Account</Button>
  </form></PageShell>);
}