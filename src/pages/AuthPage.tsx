import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignUp from '../components/Auth/SignUp';
import Login from '../components/Auth/Login';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full">
        {mode === 'signup' ? (
          <SignUp
            onSuccess={handleSuccess}
            onSwitchToLogin={() => setMode('login')}
          />
        ) : (
          <Login
            onSuccess={handleSuccess}
            onSwitchToSignUp={() => setMode('signup')}
          />
        )}
      </div>
    </div>
  );
}
