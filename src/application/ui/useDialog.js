import { reactive } from '../../shared/vue.js';

const DEFAULT_DIALOG = {
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: '確認',
    cancelLabel: '取消',
    isDanger: false,
    onConfirm: null
};

export function useDialog() {
    const dialog = reactive({ ...DEFAULT_DIALOG });

    const openDialog = (options) => {
        Object.assign(dialog, {
            ...DEFAULT_DIALOG,
            isOpen: true,
            ...options,
            isDanger: Boolean(options.isDanger)
        });
    };

    const closeDialog = () => {
        Object.assign(dialog, DEFAULT_DIALOG);
    };

    const confirmDialog = () => {
        if (typeof dialog.onConfirm === 'function') {
            dialog.onConfirm();
        }

        closeDialog();
    };

    return {
        dialog,
        openDialog,
        closeDialog,
        confirmDialog
    };
}
