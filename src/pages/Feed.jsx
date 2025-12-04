import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../services/api';
import { socket } from '../services/socket';
import SwipeStack from '../components/SwipeStack';
import WelcomeModal from '../components/WelcomeModal';
import Tooltip from '../components/Tooltip';

export default function Feed() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lat, setLat] = useState(0);
  const [lng, setLng] = useState(0);
  const [radius, setRadius] = useState(10);
  const [swipedTasks, setSwipedTasks] = useState(new Set());
  const [viewMode, setViewMode] = useState('local');
  const [showWelcome, setShowWelcome] = useState(false);

  const location = useLocation();

  useEffect(() => {
    // Check for new user flag
    if (location.state?.newUser) {
      setShowWelcome(true);
      // Clear state so it doesn't show on refresh
      window.history.replaceState({}, document.title);
    }

    console.log('Feed component mounted, requesting location...');
    navigator.geolocation.getCurrentPosition((pos) => {
      console.log('Location granted:', pos.coords.latitude, pos.coords.longitude);
      setLat(pos.coords.latitude);
      setLng(pos.coords.longitude);
      fetchTasks(pos.coords.latitude, pos.coords.longitude, radius, 'local');
    }, (error) => {
      // default location - Pune
      console.log('Location denied or error, using default Pune:', error);
      setLat(18.5204); setLng(73.8567);
      fetchTasks(18.5204, 73.8567, radius, 'local');
    }, {
      timeout: 5000,
      enableHighAccuracy: false
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    socket.on('server:task:new', (task) => {
      if (viewMode === 'remote' && task.isRemote) {
        setTasks(prev => [task, ...prev]);
      } else if (viewMode === 'local' && !task.isRemote) {
        setTasks(prev => [task, ...prev]);
      }
    });
    return () => socket.off('server:task:new');
  }, [viewMode]);

  async function fetchTasks(latV, lngV, radiusKm, mode = viewMode) {
    try {
      setLoading(true);
      const params = { lat: latV, lng: lngV, radius: radiusKm, type: mode };
      const r = await API.get('/tasks', { params });
      console.log('Tasks received:', r.data.tasks);
      const newTasks = r.data.tasks.filter(t => !swipedTasks.has(t._id));
      setTasks(newTasks || []);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSwipe(direction, task) {
    console.log(`Swiped ${direction} on task:`, task.title);
    setSwipedTasks(prev => new Set([...prev, task._id]));

    try {
      await API.post(`/tasks/${task._id}/swipe`, {
        action: direction === 'right' ? 'interested' : 'passed',
        uid: localStorage.getItem('uid') || 'test-uid'
      });
    } catch (err) {
      console.error('Error saving swipe:', err);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4 relative">
      <WelcomeModal isOpen={showWelcome} onClose={() => setShowWelcome(false)} />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Discover <span className="text-primary">Tasks</span>
          </h1>
          <p className="text-white/70 text-lg">Swipe to find your next opportunity</p>
        </div>

        {/* Floating Control Panel */}
        <div className="absolute top-4 right-4 z-10">
          <div className="glass rounded-2xl p-3 backdrop-blur-md border border-white/10 shadow-xl">
            {/* Mode Toggle */}
            <div className="flex gap-2 mb-3">
              <Tooltip text="Find tasks near you" position="bottom">
                <button
                  onClick={() => {
                    setViewMode('local');
                    fetchTasks(lat, lng, radius, 'local');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'local'
                    ? 'bg-primary text-white shadow-lg'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                >
                  📍 Local
                </button>
              </Tooltip>

              <Tooltip text="Work from anywhere" position="bottom">
                <button
                  onClick={() => {
                    setViewMode('remote');
                    fetchTasks(lat, lng, radius, 'remote');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${viewMode === 'remote'
                    ? 'bg-accent-blue text-white shadow-lg'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                >
                  🌍 Remote
                </button>
              </Tooltip>
            </div>

            {/* Radius Slider (Only for Local) */}
            {viewMode === 'local' && (
              <div className="fade-in">
                <div className="text-white/50 text-xs mb-2 text-center">
                  Radius: {radius} km
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={radius}
                  onChange={(e) => {
                    const newRadius = Number(e.target.value);
                    setRadius(newRadius);
                    fetchTasks(lat, lng, newRadius, 'local');
                  }}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-white/30 text-xs mt-1">
                  <span>1</span>
                  <span>10</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Swipe Stack */}
        <SwipeStack
          tasks={tasks}
          onSwipe={handleSwipe}
          loading={loading}
        />

        {/* Instructions */}
        <div className="mt-12 text-center text-white/40 text-sm">
          <p className="md:hidden">Swipe to navigate</p>
          <p className="hidden md:block">Drag cards • Use arrow keys ← →</p>
        </div>
      </div>
    </div>
  );
}
