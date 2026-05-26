export const ConfirmDialog = {
    props: {
        dialog: {
            type: Object,
            required: true
        }
    },
    emits: ['cancel', 'confirm'],
    template: `
        <Teleport to="body">
            <div v-if="dialog.isOpen" class="dialog-backdrop" @click.self="$emit('cancel')">
                <section
                    class="dialog"
                    role="dialog"
                    aria-modal="true"
                    :aria-label="dialog.title"
                >
                    <h2>{{ dialog.title }}</h2>
                    <p>{{ dialog.message }}</p>
                    <div class="dialog-actions">
                        <button class="button button-muted" @click="$emit('cancel')">
                            {{ dialog.cancelLabel }}
                        </button>
                        <button
                            class="button"
                            :class="dialog.isDanger ? 'button-danger' : 'button-primary'"
                            @click="$emit('confirm')"
                        >
                            {{ dialog.confirmLabel }}
                        </button>
                    </div>
                </section>
            </div>
        </Teleport>
    `
};
