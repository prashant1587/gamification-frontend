
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import PageShell from '../components/page-shell';
export default function Tiers(){
  const [t,setT]=useState(null);
  useEffect(()=>{ api.get('/tiers/me').then(r=>setT(r.data)); },[]);
  return (<PageShell title="Tiers"><div>
    <h2>Tiers</h2>
    <pre>{JSON.stringify(t,null,2)}</pre>
  </div></PageShell>);
}