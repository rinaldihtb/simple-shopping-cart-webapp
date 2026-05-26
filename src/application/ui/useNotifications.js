import { ref } from '../../shared/vue.js';

const NOTIFICATION_TIMEOUT = 2400;

export function useNotifications() {
    const notifications = ref([]);

    const notify = (message, type = 'success') => {
        const id = Date.now() + Math.random();
        notifications.value.push({ id, message, type });

        window.setTimeout(() => {
            notifications.value = notifications.value.filter(
                (notification) => notification.id !== id
            );
        }, NOTIFICATION_TIMEOUT);
    };

    return {
        notifications,
        notify
    };
}
