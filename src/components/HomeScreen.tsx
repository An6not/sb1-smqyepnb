import { Battery, Wifi, Signal, Phone, MessageSquare, Camera, Image, Settings, Clock, Lock } from 'lucide-react';
import { AppType } from './PhoneSimulator';

interface HomeScreenProps {
  onOpenApp: (app: AppType) => void;
  onLock: () => void;
  currentTime: Date;
}

interface AppIconProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  onClick: () => void;
}

function AppIcon({ icon, label, color, onClick }: AppIconProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 group"
    >
      <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg transform transition-transform group-active:scale-95`}>
        {icon}
      </div>
      <span className="text-xs text-gray-700 font-medium">{label}</span>
    </button>
  );
}

function HomeScreen({ onOpenApp, onLock, currentTime }: HomeScreenProps) {
  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
      <div className="flex justify-between items-center px-6 pt-3 text-gray-800 text-xs font-medium">
        <span>{hours}:{minutes}</span>
        <div className="flex items-center gap-1.5">
          <Signal size={14} />
          <Wifi size={14} />
          <Battery size={14} />
        </div>
      </div>

      <div className="flex-1 px-8 pt-12">
        <div className="grid grid-cols-4 gap-6">
          <AppIcon
            icon={<Phone size={32} />}
            label="Телефон"
            color="bg-green-500"
            onClick={() => onOpenApp('phone')}
          />
          <AppIcon
            icon={<MessageSquare size={32} />}
            label="Сообщения"
            color="bg-blue-500"
            onClick={() => onOpenApp('messages')}
          />
          <AppIcon
            icon={<Camera size={32} />}
            label="Камера"
            color="bg-gray-700"
            onClick={() => onOpenApp('camera')}
          />
          <AppIcon
            icon={<Image size={32} />}
            label="Галерея"
            color="bg-pink-500"
            onClick={() => onOpenApp('gallery')}
          />
          <AppIcon
            icon={<Clock size={32} />}
            label="Часы"
            color="bg-orange-500"
            onClick={() => onOpenApp('clock')}
          />
          <AppIcon
            icon={<Settings size={32} />}
            label="Настройки"
            color="bg-gray-600"
            onClick={() => onOpenApp('settings')}
          />
        </div>
      </div>

      <div className="px-8 pb-8 flex justify-center">
        <button
          onClick={onLock}
          className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg active:scale-95 transition-transform"
        >
          <Lock size={24} />
        </button>
      </div>
    </div>
  );
}

export default HomeScreen;
