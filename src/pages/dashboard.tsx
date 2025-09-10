
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import PageShell from '../components/page-shell';
export default function Dashboard(){
  const [me,setMe]=useState(null);
  useEffect(()=>{ api.get('/me').then(r=>setMe(r.data)); },[]);
  return (<PageShell title="Dashboard"><div>
    <h2>Dashboard</h2>
    {me ? (<>
      <div>Hello, {me.name || me.email}</div>
      <div>Points: <b>{me.points}</b></div>
      <div>Org: {me.partnerOrg?.name} ({me.partnerOrg?.type})</div>
    </>) : 'Loading...'}
  </div></PageShell>);
}