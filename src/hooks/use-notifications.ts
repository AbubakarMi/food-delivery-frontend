
'use client';

import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from 'react';

const NOTIFICATIONS_STORAGE_KEY = 'foodie-go-notifications';

export interface Notification {
    id: string;
    title: string;
    description: string;
    read: boolean;
    createdAt: string;
    href?: string;
}

interface NotificationsContextType {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void;
    markAllAsRead: () => void;
}

const NotificationsContext = createContext<NotificationsContextType>({
    notifications: [],
    unreadCount: 0,
    addNotification: () => {},
    markAllAsRead: () => {},
});

export const NotificationsProvider = ({ children }: { children: ReactNode }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const storedNotifications = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
            if (storedNotifications) {
                setNotifications(JSON.parse(storedNotifications));
            }
        } catch (error) {
            console.error("Failed to load notifications from localStorage", error);
            setNotifications([]);
        }
        setIsLoaded(true);
    }, []);

    const saveNotifications = (newNotifications: Notification[]) => {
        try {
            // Sort by date before saving
            const sorted = newNotifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            setNotifications(sorted);
            localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(sorted));
        } catch (error) {
            console.error("Failed to save notifications to localStorage", error);
        }
    };

    const addNotification = useCallback((notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => {
        if (!isLoaded) return; // Don't add notifications until state is loaded
        const newNotification: Notification = {
            ...notification,
            id: `notif-${new Date().getTime()}`,
            read: false,
            createdAt: new Date().toISOString(),
        };
        // Use a functional update to get the latest state
        setNotifications(prev => {
            const updatedNotifications = [newNotification, ...prev];
            saveNotifications(updatedNotifications);
            return updatedNotifications;
        });
    }, [isLoaded]);

    const markAllAsRead = useCallback(() => {
        if (!isLoaded) return;
        const updatedNotifications = notifications.map(n => ({ ...n, read: true }));
        saveNotifications(updatedNotifications);
    }, [isLoaded, notifications]);
    
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <NotificationsContext.Provider value={{ notifications, unreadCount, addNotification, markAllAsRead }}>
            {children}
        </NotificationsContext.Provider>
    );
};

export const useNotifications = () => useContext(NotificationsContext);

    