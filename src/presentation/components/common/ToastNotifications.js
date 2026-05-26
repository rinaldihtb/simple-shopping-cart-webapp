export const ToastNotifications = {
    props: {
        notifications: {
            type: Array,
            required: true
        }
    },
    template: `
        <Teleport to="body">
            <div class="toast-stack" aria-live="polite" aria-atomic="true">
                <div
                    v-for="notification in notifications"
                    :key="notification.id"
                    class="toast"
                    :class="'toast-' + notification.type"
                >
                    {{ notification.message }}
                </div>
            </div>
        </Teleport>
    `
};
