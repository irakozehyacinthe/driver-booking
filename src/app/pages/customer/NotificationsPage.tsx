import { useState } from 'react';
import { Bell, CheckCheck, Car, CreditCard, Shield, Info } from 'lucide-react';
import { MOCK_NOTIFICATIONS, type Notification } from '../../data/mockData';

const typeIcon: Record<Notification['type'], React.ReactNode> = {
  booking: <Car className="w-4 h-4" />,
  payment: <CreditCard className="w-4 h-4" />,
  driver: <Car className="w-4 h-4" />,
  system: <Shield className="w-4 h-4" />,
};

const typeColor: Record<Notification['type'], string> = {
  booking: 'bg-primary/10 text-primary',
  payment: 'bg-emerald-400/10 text-emerald-400',
  driver: 'bg-accent/10 text-accent',
  system: 'bg-muted text-muted-foreground',
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(
    MOCK_NOTIFICATIONS.filter(n => n.user_id === 'u1')
  );

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, status: 'read' as const })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'read' as const } : n));
  };

  const unread = notifications.filter(n => n.status === 'unread').length;

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground">{unread} unread {unread === 1 ? 'notification' : 'notifications'}</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
            <CheckCheck className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-bold">No notifications</p>
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                n.status === 'unread'
                  ? 'bg-primary/5 border-primary/20 hover:bg-primary/10'
                  : 'bg-card border-border hover:bg-muted'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColor[n.type]}`}>
                {typeIcon[n.type]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-black ${n.status === 'unread' ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {n.title}
                  </p>
                  {n.status === 'unread' && (
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1.5">
                  {new Date(n.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
