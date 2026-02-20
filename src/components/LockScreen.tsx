import { Battery, Wifi, Signal } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
  currentTime: Date;
}

function LockScreen({ onUnlock, currentTime }: LockScreenProps) {
  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');
  const date = currentTime.toLocaleDateString('ru-RU', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div
      className="w-full h-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex flex-col"
      onClick={onUnlock}
    >
      <div className="flex justify-between items-center px-6 pt-3 text-white text-xs">
        <span className="font-medium">{hours}:{minutes}</span>
        <div className="flex items-center gap-1">
          <Signal size={14} />
          <Wifi size={14} />
          <Battery size={14} />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-white px-6">
        <div className="text-7xl font-light mb-2">
          {hours}:{minutes}
        </div>
        <div className="text-lg font-light capitalize opacity-90">
          {date}
        </div>
      </div>

      <div className="pb-8 flex flex-col items-center text-white">
        <div className="w-12 h-1 bg-white rounded-full opacity-60 mb-2"></div>
        <p className="text-sm opacity-75">Нажмите для разблокировки</p>
      </div>
    </div>
  );
}

export default LockScreen;
