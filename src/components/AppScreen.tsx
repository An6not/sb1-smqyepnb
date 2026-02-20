import { ArrowLeft, Battery, Wifi, Signal, Phone, MessageSquare, Camera, Image as ImageIcon, Settings, Clock, User, Video, Plus, Search, Zap, Bell, Globe, Sun } from 'lucide-react';
import { AppType } from './PhoneSimulator';

interface AppScreenProps {
  app: AppType;
  onClose: () => void;
  currentTime: Date;
}

function AppScreen({ app, onClose, currentTime }: AppScreenProps) {
  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');

  const getAppConfig = () => {
    switch (app) {
      case 'phone':
        return {
          title: 'Телефон',
          color: 'bg-green-500',
          icon: <Phone size={24} />
        };
      case 'messages':
        return {
          title: 'Сообщения',
          color: 'bg-blue-500',
          icon: <MessageSquare size={24} />
        };
      case 'camera':
        return {
          title: 'Камера',
          color: 'bg-gray-700',
          icon: <Camera size={24} />
        };
      case 'gallery':
        return {
          title: 'Галерея',
          color: 'bg-pink-500',
          icon: <ImageIcon size={24} />
        };
      case 'settings':
        return {
          title: 'Настройки',
          color: 'bg-gray-600',
          icon: <Settings size={24} />
        };
      case 'clock':
        return {
          title: 'Часы',
          color: 'bg-orange-500',
          icon: <Clock size={24} />
        };
      default:
        return {
          title: '',
          color: 'bg-gray-500',
          icon: null
        };
    }
  };

  const config = getAppConfig();

  const renderContent = () => {
    switch (app) {
      case 'phone':
        return (
          <div className="flex-1 bg-white p-6">
            <div className="grid grid-cols-3 gap-4">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((num) => (
                <button
                  key={num}
                  className="h-16 bg-gray-100 rounded-xl text-2xl font-light hover:bg-gray-200 active:bg-gray-300 transition-colors"
                >
                  {num}
                </button>
              ))}
            </div>
            <button className="w-full mt-6 h-14 bg-green-500 text-white rounded-full text-lg font-medium flex items-center justify-center gap-2">
              <Phone size={20} />
              Позвонить
            </button>
          </div>
        );

      case 'messages':
        return (
          <div className="flex-1 bg-white">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск"
                  className="flex-1 bg-transparent outline-none text-sm"
                />
              </div>
            </div>
            <div className="space-y-1">
              {[
                { name: 'Мама', message: 'Позвони когда освободишься', time: '10:30' },
                { name: 'Работа', message: 'Напоминание о встрече', time: '09:15' },
                { name: 'Друзья', message: 'Когда встречаемся?', time: 'Вчера' }
              ].map((chat, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 hover:bg-gray-50 active:bg-gray-100">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                    {chat.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <span className="font-medium text-sm">{chat.name}</span>
                      <span className="text-xs text-gray-500">{chat.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{chat.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'camera':
        return (
          <div className="flex-1 bg-black relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-2 border-white/30 rounded-lg"></div>
            </div>
            <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-8">
              <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <ImageIcon size={24} className="text-white" />
              </button>
              <button className="w-20 h-20 rounded-full bg-white border-4 border-gray-300"></button>
              <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <Video size={24} className="text-white" />
              </button>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="flex-1 bg-white p-4">
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-square bg-gradient-to-br from-pink-200 to-purple-300 rounded-lg"
                ></div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="flex-1 bg-white">
            <div className="space-y-1">
              {[
                { icon: <Wifi size={20} />, label: 'Wi-Fi', color: 'text-blue-500' },
                { icon: <Bell size={20} />, label: 'Уведомления', color: 'text-red-500' },
                { icon: <Sun size={20} />, label: 'Дисплей', color: 'text-orange-500' },
                { icon: <Globe size={20} />, label: 'Язык и регион', color: 'text-green-500' },
                { icon: <Zap size={20} />, label: 'Батарея', color: 'text-yellow-500' },
                { icon: <User size={20} />, label: 'Профиль', color: 'text-purple-500' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 active:bg-gray-100"
                >
                  <div className={item.color}>
                    {item.icon}
                  </div>
                  <span className="flex-1 text-sm font-medium">{item.label}</span>
                  <ArrowLeft className="rotate-180 text-gray-400" size={18} />
                </div>
              ))}
            </div>
          </div>
        );

      case 'clock':
        return (
          <div className="flex-1 bg-white flex flex-col items-center justify-center">
            <div className="text-6xl font-light text-gray-800 mb-2">
              {hours}:{minutes}
            </div>
            <div className="text-lg text-gray-500">
              {currentTime.toLocaleDateString('ru-RU', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
              })}
            </div>
            <div className="flex gap-4 mt-8">
              <button className="px-6 py-3 bg-orange-500 text-white rounded-full font-medium">
                Будильник
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-medium">
                Таймер
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className={`${config.color} text-white`}>
        <div className="flex justify-between items-center px-6 pt-3 text-xs">
          <span>{hours}:{minutes}</span>
          <div className="flex items-center gap-1.5">
            <Signal size={14} />
            <Wifi size={14} />
            <Battery size={14} />
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-4">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-white/10 active:bg-white/20 flex items-center justify-center transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-2">
            {config.icon}
            <h1 className="text-xl font-medium">{config.title}</h1>
          </div>
        </div>
      </div>
      {renderContent()}
    </div>
  );
}

export default AppScreen;
