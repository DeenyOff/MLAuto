import { useState } from "react";

import {
    createNotification,
    getUserNotifications,
    markNotificationAsRead,
    NotificationItem,
} from "@/services/notifications";

export function useNotifications() {
    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [loading, setLoading] = useState(false);

    async function fetchNotifications(userId: string) {
        setLoading(true);

        try {
            const data = await getUserNotifications(userId);
            setNotifications(data);
        } finally {
            setLoading(false);
        }
    }

    async function sendNotification(
        userId: string,
        title: string,
        message: string
    ) {
        await createNotification(userId, title, message);
    }

    async function readNotification(notificationId: string) {
        await markNotificationAsRead(notificationId);

        setNotifications((current) =>
            current.map((item) =>
                item.id === notificationId
                    ? { ...item, is_read: true }
                    : item
            )
        );
    }

    return {
        notifications,
        loading,
        fetchNotifications,
        sendNotification,
        readNotification,
    };
}