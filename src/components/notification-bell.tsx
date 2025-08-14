
'use client';

import { Bell, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useNotifications } from '@/hooks/use-notifications';
import Link from 'next/link';
import { Separator } from './ui/separator';

export default function NotificationBell() {
    const { notifications, unreadCount, markAllAsRead } = useNotifications();

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell />
                    {unreadCount > 0 && (
                        <div className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            {unreadCount}
                        </div>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">Notifications</h3>
                    {unreadCount > 0 && (
                        <Button variant="link" size="sm" onClick={markAllAsRead}>
                            Mark all as read
                        </Button>
                    )}
                </div>
                <Separator />
                {notifications.length > 0 ? (
                    <div className="mt-2 max-h-80 overflow-y-auto">
                        {notifications.map((notif) => (
                            <Link href={notif.href || '#'} key={notif.id}>
                                <div className={`p-2 rounded-lg hover:bg-accent ${notif.read ? 'opacity-60' : ''}`}>
                                    <p className="font-semibold text-sm">{notif.title}</p>
                                    <p className="text-xs text-muted-foreground">{notif.description}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{new Date(notif.createdAt).toLocaleString()}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-sm text-muted-foreground py-8">
                        You have no notifications.
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
}

    