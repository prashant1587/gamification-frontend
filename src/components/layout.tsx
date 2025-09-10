import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card, CardContent } from './index';

type Role = 'admin' | 'partner';

type LayoutProps = {
  children: React.ReactNode;
  loggedIn: boolean;
  role?: Role; // passed from App.tsx (getAuth)
};

export default function Layout({ children, loggedIn, role }: LayoutProps) {
  const navigate = useNavigate();

  // Fallback to localStorage if role prop not provided
  const resolvedRole: Role = (() => {
    if (role) return role;
    try {
      const raw = localStorage.getItem('user');
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed.role as Role) || 'partner';
    } catch {
      return 'partner';
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user'); // clear role too
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 bg-background border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="font-semibold tracking-tight">PRM Gamification</Link>

          <div className="ml-auto flex items-center gap-2">
            {loggedIn ? (
              <>
                {/* Shared/partner nav */}
                <Link to="/"><Button variant="ghost">Dashboard</Button></Link>
                <Link to="/deals"><Button variant="ghost">Deals</Button></Link>
                <Link to="/training"><Button variant="ghost">Training</Button></Link>
                <Link to="/challenges"><Button variant="ghost">Challenges</Button></Link>
                <Link to="/rewards"><Button variant="ghost">Rewards</Button></Link>
                <Link to="/leaderboards"><Button variant="ghost">Leaderboards</Button></Link>
                <Link to="/tiers"><Button variant="ghost">Tiers</Button></Link>

                {/* Admin-only nav */}
                {resolvedRole === 'admin' && (
                  <>
                    <span className="mx-2 h-6 w-px bg-border" aria-hidden />
                    <Link to="/admin/challenge-creator">
                      <Button variant="ghost">Challenge Creator</Button>
                    </Link>
                    <Link to="/admin/gamification-creator">
                      <Button variant="ghost">Gamification Creator</Button>
                    </Link>
                    <Link to="/admin/leaderboards">
                      <Button variant="ghost">Leaderboards (All)</Button>
                    </Link>
                  </>
                )}

                <Button variant="outline" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost">Login</Button></Link>
                <Link to="/signup"><Button>Signup</Button></Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            {children}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
