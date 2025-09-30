import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { LoginPage } from './pages/LoginPage';
import { CakePage } from './pages/CakePage';
import { GreetingPage } from './pages/GreetingPage';
import { GiftsPage } from './pages/GiftsPage';
import { LoveLetterPage } from './pages/LoveLetterPage';
import { VideoMessagePage } from './pages/VideoMessagePage';
import { SongLyricsPage } from './pages/SongLyricsPage';
import { ComingSoonPage } from './pages/ComingSoonPage';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cake" element={<CakePage />} />
          <Route path="/greeting" element={<GreetingPage />} />
          <Route path="/gifts" element={<GiftsPage />} />
          <Route path="/love-letter" element={<LoveLetterPage />} />
          <Route path="/video-message" element={<VideoMessagePage />} />
          <Route path="/song-lyrics" element={<SongLyricsPage />} />
          <Route path="/coming-soon" element={<ComingSoonPage />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;