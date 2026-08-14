import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GamesLibrary from './pages/GamesLibrary';
import GamePlay from './pages/GamePlay';
import Leaderboard from './pages/Leaderboard';
import AuthPage from './pages/AuthPage';
import './index.css';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-black">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<GamesLibrary />} />
            <Route path="/game/:gameId" element={<GamePlay />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/auth" element={<AuthPage />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}
