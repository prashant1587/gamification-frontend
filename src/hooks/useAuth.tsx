import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import axiosInstance from '../api/axios-instance';
import { useToast } from './use-toast';

interface User {
  id: string;
  email: string;
  [key: string]: any;
}

interface Session {
  token: string;
  user: User;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Load session on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    // Use axios instance instead of fetch
    axiosInstance.get('/session')
      .then(response => {
        const data = response.data;
        if (data?.user) {
          setUser(data.user);
          setSession({ user: data.user, token });
        } else {
          localStorage.removeItem('token');
        }
      })
      .catch((error) => {
        console.error('Session validation failed:', error);
        localStorage.removeItem('token');
      })
      .finally(() => setLoading(false));
  }, []);

  const signUp = async (email: string, password: string) => {
    try {
      const response = await axiosInstance.post('/auth/signup', {
        email,
        password
      });

      const data = response.data;

      localStorage.setItem('token', data.token);
      setUser(data.user);
      setSession({ user: data.user, token: data.token });

      toast({
        title: "Account created",
        description: "Welcome! Your account has been successfully created."
      });

      return { error: null };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Sign up failed';
      
      toast({
        variant: "destructive",
        title: "Sign up failed",
        description: errorMessage
      });
      
      return { error: error.response?.data || error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password
      });

      const data = response.data;

      localStorage.setItem('token', data.token);
      setUser(data.user);
      setSession({ user: data.user, token: data.token });

      toast({
        title: "Welcome back!",
        description: "You have successfully signed in."
      });

      return { error: null };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Sign in failed';
      
      toast({
        variant: "destructive",
        title: "Sign in failed",
        description: errorMessage
      });
      
      return { error: error.response?.data || error };
    }
  };

  const signOut = async () => {
    try {
      // Call logout endpoint
      await axiosInstance.post('/auth/logout');

      // Clear local state
      localStorage.removeItem('token');
      setUser(null);
      setSession(null);

      toast({
        title: "Signed out",
        description: "You have been successfully signed out."
      });

      return { error: null };
    } catch (error: any) {
      // Even if the server request fails, still clear local state
      localStorage.removeItem('token');
      setUser(null);
      setSession(null);

      console.error('Logout request failed:', error);
      
      toast({
        variant: "destructive",
        title: "Sign out completed",
        description: "You have been signed out (server error occurred)."
      });
      
      return { error: error.response?.data || error };
    }
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};