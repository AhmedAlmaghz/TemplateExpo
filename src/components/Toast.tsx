import React from 'react';
import { View, Text, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useNotifStore } from '../store/notifStore';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const Toast: React.FC = () => {
  const { notifications, removeNotification } = useNotifStore();

  React.useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [notifications]);

  if (notifications.length === 0) return null;

  return (
    <View className="absolute bottom-10 left-0 right-0 z-[100] px-6">
      {notifications.map((notif) => (
        <ToastItem 
          key={notif.id} 
          notif={notif} 
          onClose={() => removeNotification(notif.id)} 
        />
      ))}
    </View>
  );
};

const ToastItem = ({ notif, onClose }) => {
  const typeStyles = {
    success: { bg: 'bg-emerald-500', icon: CheckCircle2 },
    error: { bg: 'bg-rose-500', icon: AlertCircle },
    info: { bg: 'bg-blue-500', icon: Info },
    warning: { bg: 'bg-amber-500', icon: AlertTriangle },
  };

  const config = typeStyles[notif.type] || typeStyles.info;
  const Icon = config.icon;

  return (
    <View className={`${config.bg} flex-row items-center p-5 rounded-3xl mb-3 shadow-2xl`}>
      <Icon size={24} color="#fff" />
      <Text className="flex-1 text-white font-extrabold text-base ml-3">
        {notif.message}
      </Text>
      <TouchableOpacity onPress={onClose} className="ml-4 p-1 bg-white/20 rounded-full">
        <X size={16} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};
