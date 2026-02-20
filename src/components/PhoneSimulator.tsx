import { useState, useEffect } from 'react';
import LockScreen from './LockScreen';
import HomeScreen from './HomeScreen';
import AppScreen from './AppScreen';

export type AppType = 'phone' | 'messages' | 'camera' | 'gallery' | 'settings' | 'clock' | null;

function PhoneSimulator() {
  const [isLocked, setIsLocked] = useState(true);
  const [currentApp, setCurrentApp] = useState<AppType>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleOpenApp = (app: AppType) => {
    setCurrentApp(app);
  };

  const handleCloseApp = () => {
    setCurrentApp(null);
  };

  const handleLock = () => {
    setIsLocked(true);
    setCurrentApp(null);
  };

  return (
    <div className="relative">
      <div className="w-[375px] h-[812px] bg-black rounded-[3rem] shadow-2xl p-3 border-8 border-gray-900">
        <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50"></div>

          {isLocked ? (
            <LockScreen onUnlock={handleUnlock} currentTime={currentTime} />
          ) : currentApp ? (
            <AppScreen app={currentApp} onClose={handleCloseApp} currentTime={currentTime} />
          ) : (
            <HomeScreen
              onOpenApp={handleOpenApp}
              onLock={handleLock}
              currentTime={currentTime}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default PhoneSimulator;
