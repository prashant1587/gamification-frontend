
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { Button } from '../components/index';
import PageShell from '../components/page-shell';
export default function Challenges(){
  const [list,setList]=useState([]); const [progress,setProg]=useState(null);
  useEffect(()=>{ api.get('/challenges').then(r=>setList(r.data)); },[]);
  const check = async (id)=>{ const r = await api.get(`/challenges/${id}/progress`); setProg(r.data); };
  return (<PageShell title="Challenges"><div>
    <h2>Challenges</h2>
    <ul>{list.map(c=>(
      <li key={c._id}>
        <b>{c.name}</b> — {c.description} ({new Date(c.startAt).toLocaleDateString()} – {new Date(c.endAt).toLocaleDateString()})
        <Button onClick={()=>check(c._id)}>Check Progress</Button>
      </li>))}</ul>
    {progress && <div>Progress: {progress.progress}/{progress.goal} {progress.complete && '✅ Complete'}</div>}
  </div></PageShell>);
}