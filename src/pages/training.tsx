
import { useState } from 'react';
import api from '../api/axiosInstance';
import { Button } from '../components/index';
import PageShell from '../components/page-shell';
export default function Training(){
  const [trackCode,setTrack]=useState('SalesBasics');
  const [msg,setMsg]=useState('');
  const complete = async ()=>{ await api.post('/training/complete',{ trackCode, score: 90 }); setMsg('Training complete (points awarded)!'); };
  return (<PageShell title="Training"><div>
    <h2>Training</h2>
    <select value={trackCode} onChange={e=>setTrack(e.target.value)}>
      <option>SalesBasics</option><option>TechCert1</option>
    </select>
    <Button onClick={complete}>Mark Complete</Button>
    {msg && <div>{msg}</div>}
  </div></PageShell>);
}