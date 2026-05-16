import { useState, useEffect, useMemo } from 'react';
import { RoomCreation } from './components/RoomCreation';
import { QRGenerator } from './components/QRGenerator';
import { SwipeCard } from './components/SwipeCard';
import { Results } from './components/Results';
import { ProfilePage } from './components/ProfilePage';
import { LikedRestaurants } from './components/LikedRestaurants';
import { TourPlanner } from './components/TourPlanner';
import { TourShareCard } from './components/TourShareCard';
import type { ViewState, RoomSettings, Restaurant, UserProfile, FoodTour, RestaurantGroupStats } from './types';
import { MOCK_RESTAURANTS } from './mockData';
import { AnimatePresence, motion } from 'framer-motion';
import { User, Heart, Share2 } from 'lucide-react';
import { ChickenLogo } from './components/ChickenLogo';

function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [settings, setSettings] = useState<RoomSettings>({
    name: '오늘의 점심',
    radius: 1000,
    category: '전체'
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionLikes, setSessionLikes] = useState<Restaurant[]>([]);
  const [activeTour, setActiveTour] = useState<FoodTour | null>(null);
  
  // Persistent User Profile
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('user_profile');
    return saved ? JSON.parse(saved) : {
      nickname: '미식가 치킨',
      restrictions: [],
      stats: {
        totalSwipes: 0,
        likes: 0,
        categoryDistribution: {}
      }
    };
  });

  // All time liked restaurants
  const [allLiked, setAllLiked] = useState<Restaurant[]>(() => {
    const saved = localStorage.getItem('all_liked');
    return saved ? JSON.parse(saved) : [];
  });

  // Mock Group Stats
  const groupStats = useMemo(() => {
    const stats: Record<string, RestaurantGroupStats> = {};
    MOCK_RESTAURANTS.forEach(r => {
      const baseLikes = Math.floor(Math.random() * 6) + 2; 
      const finalLikes = baseLikes + (sessionLikes.find(l => l.id === r.id) ? 1 : 0);
      let restrictedCount = 0;
      let reasons: string[] = [];
      if (r.tags.includes('치킨') || r.tags.includes('스테이크')) {
        restrictedCount = Math.random() > 0.7 ? 1 : 0;
        if (restrictedCount > 0) reasons.push('비건');
      }
      if (r.tags.includes('일식')) {
        restrictedCount = Math.random() > 0.8 ? 2 : 0;
        if (restrictedCount > 0) reasons.push('해산물 알러지');
      }
      stats[r.id] = { restaurantId: r.id, likeCount: finalLikes, restrictedCount, restrictedReasons: reasons };
    });
    return stats;
  }, [view === 'RESULTS', sessionLikes]);

  useEffect(() => {
    localStorage.setItem('user_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('all_liked', JSON.stringify(allLiked));
  }, [allLiked]);

  const handleSwipe = (direction: 'left' | 'right') => {
    const currentRestaurant = MOCK_RESTAURANTS[currentIndex];
    const newStats = { ...profile.stats };
    newStats.totalSwipes += 1;
    const category = currentRestaurant.tags[0] || '기타';
    newStats.categoryDistribution[category] = (newStats.categoryDistribution[category] || 0) + 1;

    if (direction === 'right') {
      newStats.likes += 1;
      setSessionLikes([...sessionLikes, currentRestaurant]);
      if (!allLiked.find(r => r.id === currentRestaurant.id)) {
        setAllLiked([...allLiked, currentRestaurant]);
      }
    }

    setProfile({ ...profile, stats: newStats });

    if (currentIndex < MOCK_RESTAURANTS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setView('RESULTS');
    }
  };

  const handleSaveTour = (tour: FoodTour) => {
    setActiveTour(tour);
    setView('TOUR_SHARE');
  };

  const handleRestart = () => {
    setView('HOME');
    setSessionLikes([]);
    setCurrentIndex(0);
    setActiveTour(null);
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', background: '#FDFDFD' }}>
      
      {/* Header Buttons */}
      <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', gap: '12px', zIndex: 100 }}>
        <button onClick={() => setView('LIKED')} className="glass" style={{ width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Heart size={20} color="var(--primary)" />
        </button>
        <button onClick={() => setView('PROFILE')} className="glass" style={{ width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <User size={20} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {view === 'HOME' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', paddingTop: '40px' }}>
            
            <div style={{ textAlign: 'center' }}>
              <ChickenLogo size={80} />
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(45deg, #FF5A5A, #FFCF33)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                RunChicken
              </h1>
            </div>

            {/* Swipe Section */}
            <div style={{ width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{currentIndex + 1} / {MOCK_RESTAURANTS.length}</h2>
                <p style={{ color: 'var(--text-muted)' }}>스와이프하여 메뉴를 골라보세요!</p>
              </div>
              <div className="swipe-container" style={{ height: '480px' }}>
                {MOCK_RESTAURANTS.map((restaurant, index) => (
                  index >= currentIndex && (
                    <SwipeCard
                      key={restaurant.id}
                      restaurant={restaurant}
                      isFront={index === currentIndex}
                      onSwipe={handleSwipe}
                    />
                  )
                )).reverse()}
              </div>
            </div>

            {/* Room Creation & Settings Section */}
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                <button onClick={() => setView('ROOM')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}>
                  <Share2 size={18} /> 팀원 초대하기 (QR 생성)
                </button>
              </div>
              <RoomCreation 
                onCreate={(newSettings) => setSettings(newSettings)} 
                restrictions={profile.restrictions} 
                initialSettings={settings}
              />
            </div>
          </motion.div>
        )}

        {view === 'ROOM' && (
          <motion.div key="room" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{settings?.name}</h1>
            </div>
            <QRGenerator roomUrl={window.location.href + '?room=123'} onStart={() => setView('HOME')} />
          </motion.div>
        )}

        {view === 'RESULTS' && (
          <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Results picks={sessionLikes} groupStats={groupStats} onRestart={handleRestart} onPlanTour={() => setView('TOUR_PLANNER')} />
          </motion.div>
        )}

        {view === 'PROFILE' && (
          <motion.div key="profile" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}>
            <ProfilePage profile={profile} onBack={() => setView('HOME')} onUpdateRestrictions={(res) => setProfile({ ...profile, restrictions: res })} />
          </motion.div>
        )}

        {view === 'LIKED' && (
          <motion.div key="liked" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <LikedRestaurants likedList={allLiked} onBack={() => setView('HOME')} />
          </motion.div>
        )}

        {view === 'TOUR_PLANNER' && (
          <motion.div key="planner" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <TourPlanner selectedRestaurants={sessionLikes} onBack={() => setView('RESULTS')} onSave={handleSaveTour} />
          </motion.div>
        )}

        {view === 'TOUR_SHARE' && activeTour && (
          <motion.div key="share" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <TourShareCard tour={activeTour} onBack={() => setView('TOUR_PLANNER')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
