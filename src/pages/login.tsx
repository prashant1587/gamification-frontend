import { useState } from "react";
import api from "../api/axiosInstance";
import { Button, Card, Input, Label } from '../components';
import PageShell from '../components/page-shell';

export default function Login() {
  const [email, setEmail] = useState("demo@partner.com");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem('user', JSON.stringify({ role: data.user.role }));
      window.location.href = "/";
    } catch (e) {
      setError(e?.response?.data?.message || "Login failed");
    }
  };

  return (<PageShell title="Login">
    <Card className="max-w-sm mx-auto mt-12 p-6">
      <h2 className="text-lg font-bold mb-4">Login</h2>
      {error && <div className="text-red-500">{error}</div>}
      <Label>Email</Label>
      <Input value={email} onChange={(e) => setEmail(e.target.value)} />
      <Label>Password</Label>
      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button className="mt-4 w-full" onClick={submit}>
        Login
      </Button>
    </Card>
  </PageShell>);
}