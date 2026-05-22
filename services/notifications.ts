import { supabase } from "@/services/supabase";

export type NotificationItem = {
    id: string;
    id_vartotojas: string;
    title: string;
    message: string;
    is_read: boolean;
    created_at: string;
};

export async function createNotification(
    userId: string,
    title: string,
    message: string
) {
    const { error } = await supabase
        .from("pranesimai")
        .insert({
            id_vartotojas: userId,
            title,
            message,
        });

    if (error) {
        throw error;
    }
}

export async function getUserNotifications(userId: string): Promise<NotificationItem[]> {
    const { data, error } = await supabase
        .from("pranesimai")
        .select("*")
        .eq("id_vartotojas", userId)
        .order("created_at", { ascending: false });

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function markNotificationAsRead(notificationId: string) {
    const { error } = await supabase
        .from("pranesimai")
        .update({ is_read: true })
        .eq("id", notificationId);

    if (error) {
        throw error;
    }
}