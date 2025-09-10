
import { useState } from 'react';
import api from '../api/axiosInstance';
import { Input } from '../components';
import { Button } from '../components/index';
import PageShell from '../components/page-shell';
export default function Leaderboards(){
  const [key,setKey]=useState('POINTS_MONTH_2025-09');
  const [rows,setRows]=useState([]);
  const load = async ()=>{ const {data} = await api.get(`/leaderboards/${key}`); setRows(data?.rows || []); };
  return (<PageShell title="Leaderboards"><div>
    <h2>Leaderboards</h2>
    <Input value={key} onChange={e=>setKey(e.target.value)} />
    <Button onClick={load}>Load</Button>
    <ol>{rows.map((r,idx)=>(<li key={idx}>{r.rank}. {r.user} — {r.score}</li>))}</ol>
  </div></PageShell>);
}