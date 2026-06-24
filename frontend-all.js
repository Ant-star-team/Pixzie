// ============================================================
// FRONTEND - ALL CODE IN ONE FILE
// Save as: frontend-all.js
// ============================================================

// ---------- package.json ----------
/*
{
  "name": "pixzie-frontend",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.14.0",
    "axios": "^1.4.0",
    "socket.io-client": "^4.6.0",
    "framer-motion": "^10.12.0",
    "react-hot-toast": "^2.4.1",
    "react-icons": "^4.9.0",
    "@tailwindcss/forms": "^0.5.3",
    "html2canvas": "^1.4.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "devDependencies": {
    "react-scripts": "5.0.1",
    "tailwindcss": "^3.3.2",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24"
  }
}
*/

// ---------- tailwind.config.js ----------
/*
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',
        secondary: '#FF6B9D',
        accent: '#00D4FF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
*/

// ---------- vercel.json ----------
/*
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
*/

// ---------- public/manifest.json ----------
/*
{
  "short_name": "Pixzie",
  "name": "Pixzie - Your Living Digital Companion",
  "icons": [
    {
      "src": "icons/icon-192.png",
      "type": "image/png",
      "sizes": "192x192",
      "purpose": "any maskable"
    },
    {
      "src": "icons/icon-512.png",
      "type": "image/png",
      "sizes": "512x512",
      "purpose": "any maskable"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#6C63FF",
  "background_color": "#0a0a0f",
  "orientation": "portrait",
  "categories": ["lifestyle", "social", "productivity"],
  "description": "Your personal digital space with a living pet."
}
*/

// ---------- src/index.js ----------
/*
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

serviceWorkerRegistration.register();
*/

// ---------- src/index.css ----------
/*
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gray-900 text-white antialiased;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    padding-bottom: 80px;
  }
}

@layer components {
  .glass {
    @apply bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl;
  }
  .glass-card {
    @apply bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  }
  .glass-tab {
    @apply bg-black/40 backdrop-blur-xl border-t border-white/10;
  }
  .gradient-text {
    @apply bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent;
  }
}

::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: rgba(255,255,255,0.05);
}
::-webkit-scrollbar-thumb {
  background: rgba(108,99,255,0.5);
  border-radius: 10px;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
.float {
  animation: float 3s ease-in-out infinite;
}
*/

// ---------- src/service-worker.js ----------
/*
const CACHE_NAME = 'pixzie-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/static/css/main.css',
  '/static/js/main.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
*/

// ---------- src/serviceWorkerRegistration.js ----------
/*
const isLocalhost = Boolean(
  window.location.hostname === 'localhost' ||
    window.location.hostname === '[::1]' ||
    window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)
);

export function register(config) {
  if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
    const publicUrl = new URL(process.env.PUBLIC_URL, window.location.href);
    if (publicUrl.origin !== window.location.origin) {
      return;
    }

    window.addEventListener('load', () => {
      const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;

      if (isLocalhost) {
        checkValidServiceWorker(swUrl, config);
      } else {
        registerValidSW(swUrl, config);
      }
    });
  }
}

function registerValidSW(swUrl, config) {
  navigator.serviceWorker
    .register(swUrl)
    .then((registration) => {
      registration.onupdatefound = () => {
        const installingWorker = registration.installing;
        if (installingWorker == null) {
          return;
        }
        installingWorker.onstatechange = () => {
          if (installingWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              console.log('New content is available.');
            } else {
              console.log('Content is cached for offline use.');
            }
          }
        };
      };
    })
    .catch((error) => {
      console.error('Error during service worker registration:', error);
    });
}

function checkValidServiceWorker(swUrl, config) {
  fetch(swUrl, {
    headers: { 'Service-Worker': 'script' },
  })
    .then((response) => {
      const contentType = response.headers.get('content-type');
      if (
        response.status === 404 ||
        (contentType != null && contentType.indexOf('javascript') === -1)
      ) {
        navigator.serviceWorker.ready.then((registration) => {
          registration.unregister().then(() => {
            window.location.reload();
          });
        });
      } else {
        registerValidSW(swUrl, config);
      }
    })
    .catch(() => {
      console.log('No internet connection found. App is running in offline mode.');
    });
}

export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => {
        registration.unregister();
      })
      .catch((error) => {
        console.error(error.message);
      });
  }
}
*/

// ---------- src/App.js ----------
/*
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { PetProvider } from './context/PetContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import HomeScreen from './components/Dashboard/HomeScreen';
import ProfileV2 from './components/Profile/ProfileV2';
import DigitalIdentityCard from './components/Profile/DigitalIdentityCard';
import PetContainer from './components/Pet/PetContainer';
import PetInteraction from './components/Pet/PetInteraction';
import ChatList from './components/Chat/ChatList';
import ChatRoom from './components/Chat/ChatRoom';
import PetFightArena from './components/PetFight/PetFightArena';
import RealTimePVP from './components/PetFight/RealTimePVP';
import TournamentBracket from './components/PetFight/TournamentBracket';
import BettingSystem from './components/PetFight/BettingSystem';
import TrainingMiniGames from './components/Training/TrainingMiniGames';
import ClanSystem from './components/Clan/ClanSystem';
import SeasonalEvents from './components/Events/SeasonalEvents';
import MusicPlayer from './components/Music/MusicPlayer';
import PhotoFrame from './components/PhotoFrame/PhotoFrame';
import RewardSystem from './components/Reward/RewardSystem';
import EmojiSystem from './components/Emoji/EmojiSystem';
import Analytics from './components/Dashboard/Analytics';
import Navbar from './components/Common/Navbar';
import './index.css';

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));
    return () => {
      window.removeEventListener('online', () => setIsOnline(true));
      window.removeEventListener('offline', () => setIsOnline(false));
    };
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <PetProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
              {!isOnline && (
                <div className="bg-yellow-500 text-black text-center p-2 text-sm font-semibold">
                  📡 You're offline. Some features may be limited.
                </div>
              )}
              <Toaster 
                position="top-center"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(20px)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '16px'
                  }
                }}
              />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/" element={<HomeScreen />} />
                <Route path="/profile" element={<ProfileV2 />} />
                <Route path="/identity-card" element={<DigitalIdentityCard />} />
                <Route path="/pet" element={<PetContainer />} />
                <Route path="/pet-interaction" element={<PetInteraction />} />
                <Route path="/chat" element={<ChatList />} />
                <Route path="/chat/:id" element={<ChatRoom />} />
                <Route path="/fight" element={<PetFightArena />} />
                <Route path="/pvp" element={<RealTimePVP />} />
                <Route path="/tournament" element={<TournamentBracket />} />
                <Route path="/betting" element={<BettingSystem />} />
                <Route path="/training" element={<TrainingMiniGames />} />
                <Route path="/clan" element={<ClanSystem />} />
                <Route path="/events" element={<SeasonalEvents />} />
                <Route path="/music" element={<MusicPlayer />} />
                <Route path="/photoframe" element={<PhotoFrame />} />
                <Route path="/rewards" element={<RewardSystem />} />
                <Route path="/emoji" element={<EmojiSystem />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
              <Navbar />
            </div>
          </Router>
        </PetProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
*/

// ---------- src/context/AuthContext.js ----------
/*
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const res = await axios.get(`${API_URL}/user/me`);
      setUser(res.data);
    } catch (error) {
      localStorage.removeItem('token');
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      toast.success('Welcome back! 🎉');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return { success: false };
    }
  };

  const signup = async (username, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/signup`, { username, email, password });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      toast.success('Welcome to Pixzie! 🎉');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
      return { success: false };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    toast.success('See you later! 👋');
  };

  const updateUser = async (data) => {
    try {
      const res = await axios.put(`${API_URL}/user/update`, data);
      setUser(res.data);
      toast.success('Profile updated! ✨');
      return { success: true };
    } catch (error) {
      toast.error('Update failed');
      return { success: false };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser, token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
*/

// ---------- src/context/PetContext.js ----------
/*
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const PetContext = createContext();
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const PetProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && user.pet) {
      fetchPet();
    }
  }, [user]);

  const fetchPet = async () => {
    if (!user?.pet) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/pet/${user.pet}`);
      setPet(res.data);
    } catch (error) {
      console.error('Pet fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const feedPet = async () => {
    try {
      const res = await axios.post(`${API_URL}/pet/feed/${pet._id}`);
      setPet(res.data);
      toast.success('🍖 Pet fed!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to feed pet');
      return { success: false };
    }
  };

  const playWithPet = async () => {
    try {
      const res = await axios.post(`${API_URL}/pet/play/${pet._id}`);
      setPet(res.data);
      toast.success('🎾 Play time!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to play');
      return { success: false };
    }
  };

  const petPet = async () => {
    try {
      const res = await axios.post(`${API_URL}/pet/pet/${pet._id}`);
      setPet(res.data);
      toast.success('💕 Pet loves it!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to pet');
      return { success: false };
    }
  };

  return (
    <PetContext.Provider value={{ pet, loading, fetchPet, feedPet, playWithPet, petPet }}>
      {children}
    </PetContext.Provider>
  );
};

export const usePet = () => useContext(PetContext);
*/

// ---------- src/context/ThemeContext.js ----------
/*
import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('pixzie-theme') || 'glass');

  useEffect(() => {
    localStorage.setItem('pixzie-theme', theme);
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
*/

// ---------- src/components/Auth/Login.js ----------
/*
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FaEnvelope, FaLock } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text">Pixzie</h1>
          <p className="text-white/40 text-sm mt-2">Welcome back!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-white/60 block mb-1">Email</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full glass pl-10 pr-4 py-3 rounded-xl outline-none focus:ring-1 focus:ring-primary"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-white/60 block mb-1">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full glass pl-10 pr-4 py-3 rounded-xl outline-none focus:ring-1 focus:ring-primary"
                placeholder="Enter your password"
                required
              