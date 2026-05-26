import {
    createApp,
    computed,
    onMounted,
    onUnmounted,
    reactive,
    ref
} from 'https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js';

const formatCurrency = (value) => new Intl.NumberFormat('zh-TW').format(value);

function useProducts() {
    const products = ref([]);
    const isLoading = ref(false);
    const error = ref('');
    const searchTerm = ref('');

    const filteredProducts = computed(() => {
        const keyword = searchTerm.value.trim().toLowerCase();

        if (!keyword) {
            return products.value;
        }

        return products.value.filter((product) =>
            product.name.toLowerCase().includes(keyword)
        );
    });

    const loadProducts = async () => {
        isLoading.value = true;
        error.value = '';

        try {
            await new Promise((resolve) => setTimeout(resolve, 600));
            products.value = [
                { id: 1, name: '無線藍牙耳機', price: 2999, image: 'earphones.jpg' },
                { id: 2, name: '智慧手錶', price: 8999, image: 'smartwatch.jpg' },
                { id: 3, name: '便攜式充電器', price: 1299, image: 'powerbank.jpg' },
                { id: 4, name: '無線滑鼠', price: 899, image: 'mouse.jpg' },
                { id: 5, name: '機械鍵盤', price: 3999, image: 'keyboard.jpg' },
                { id: 6, name: '網路攝影機', price: 2199, image: 'webcam.jpg' },
                { id: 7, name: 'USB隨身碟', price: 599, image: 'usb.jpg' },
                { id: 8, name: '桌面擴音器', price: 1599, image: 'speaker.jpg' }
            ];
        } catch (loadError) {
            error.value = '商品載入失敗，請稍後再試。';
        } finally {
            isLoading.value = false;
        }
    };

    return {
        products,
        isLoading,
        error,
        searchTerm,
        filteredProducts,
        loadProducts
    };
}

function useCart() {
    const cartItems = ref([]);

    const totalQuantity = computed(() =>
        cartItems.value.reduce((total, item) => total + item.quantity, 0)
    );

    const totalPrice = computed(() =>
        cartItems.value.reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
        )
    );

    const addToCart = (product) => {
        const existingItem = cartItems.value.find(
            (item) => item.product.id === product.id
        );

        if (existingItem) {
            existingItem.quantity += 1;
            return;
        }

        cartItems.value.push({
            product,
            quantity: 1
        });
    };

    const removeFromCart = (productId) => {
        cartItems.value = cartItems.value.filter(
            (item) => item.product.id !== productId
        );
    };

    const updateQuantity = (productId, quantity) => {
        const item = cartItems.value.find(
            (cartItem) => cartItem.product.id === productId
        );

        if (!item) {
            return;
        }

        const normalizedQuantity = Number.parseInt(quantity, 10);

        if (Number.isNaN(normalizedQuantity) || normalizedQuantity < 1) {
            item.quantity = 1;
            return;
        }

        item.quantity = normalizedQuantity;
    };

    const changeQuantity = (productId, change) => {
        const item = cartItems.value.find(
            (cartItem) => cartItem.product.id === productId
        );

        if (!item) {
            return;
        }

        updateQuantity(productId, item.quantity + change);
    };

    const clearCart = () => {
        cartItems.value = [];
    };

    return {
        cartItems,
        totalQuantity,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        changeQuantity,
        clearCart
    };
}

function useNotifications() {
    const notifications = ref([]);

    const notify = (message, type = 'success') => {
        const id = Date.now() + Math.random();
        notifications.value.push({ id, message, type });

        window.setTimeout(() => {
            notifications.value = notifications.value.filter(
                (notification) => notification.id !== id
            );
        }, 2400);
    };

    return {
        notifications,
        notify
    };
}

function useDialog() {
    const dialog = reactive({
        isOpen: false,
        title: '',
        message: '',
        confirmLabel: '確認',
        cancelLabel: '取消',
        isDanger: false,
        onConfirm: null
    });

    const openDialog = (options) => {
        Object.assign(dialog, {
            isOpen: true,
            title: options.title,
            message: options.message,
            confirmLabel: options.confirmLabel ?? '確認',
            cancelLabel: options.cancelLabel ?? '取消',
            isDanger: Boolean(options.isDanger),
            onConfirm: options.onConfirm
        });
    };

    const closeDialog = () => {
        dialog.isOpen = false;
        dialog.onConfirm = null;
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

const ProductSearch = {
    props: {
        modelValue: {
            type: String,
            default: ''
        },
        resultCount: {
            type: Number,
            required: true
        }
    },
    emits: ['update:modelValue'],
    template: `
        <section class="toolbar" aria-label="商品搜尋">
            <label class="search-field">
                <span class="search-icon" aria-hidden="true">⌕</span>
                <input
                    type="search"
                    :value="modelValue"
                    placeholder="搜尋商品名稱"
                    @input="$emit('update:modelValue', $event.target.value)"
                >
            </label>
            <p class="result-count">{{ resultCount }} 件商品</p>
        </section>
    `
};

const ProductCard = {
    props: {
        product: {
            type: Object,
            required: true
        }
    },
    emits: ['add-to-cart'],
    methods: {
        formatCurrency
    },
    template: `
        <article class="product-card">
            <div class="product-image" aria-hidden="true">圖片</div>
            <div class="product-info">
                <h2 class="product-title">{{ product.name }}</h2>
                <p class="product-price">NT$ {{ formatCurrency(product.price) }}</p>
            </div>
            <button class="button button-primary" @click="$emit('add-to-cart', product)">
                加入購物車
            </button>
        </article>
    `
};

const ProductList = {
    components: {
        ProductCard
    },
    props: {
        products: {
            type: Array,
            required: true
        },
        isLoading: {
            type: Boolean,
            default: false
        },
        error: {
            type: String,
            default: ''
        }
    },
    emits: ['add-to-cart'],
    template: `
        <div>
            <p v-if="isLoading" class="state-message">載入中...</p>
            <p v-else-if="error" class="state-message state-message-error">{{ error }}</p>
            <p v-else-if="products.length === 0" class="state-message">
                找不到符合條件的商品
            </p>
            <section v-else class="products-grid" aria-label="商品列表">
                <ProductCard
                    v-for="product in products"
                    :key="product.id"
                    :product="product"
                    @add-to-cart="$emit('add-to-cart', $event)"
                />
            </section>
        </div>
    `
};

const CartSidebar = {
    props: {
        isOpen: {
            type: Boolean,
            required: true
        },
        items: {
            type: Array,
            required: true
        },
        totalQuantity: {
            type: Number,
            required: true
        },
        totalPrice: {
            type: Number,
            required: true
        },
        isCheckingOut: {
            type: Boolean,
            default: false
        }
    },
    emits: [
        'close',
        'checkout',
        'request-remove',
        'change-quantity',
        'update-quantity'
    ],
    methods: {
        formatCurrency
    },
    template: `
        <aside class="cart-sidebar" :class="{ open: isOpen }" aria-label="購物車">
            <div class="cart-header">
                <div>
                    <h2>購物車</h2>
                    <p>{{ totalQuantity }} 件商品</p>
                </div>
                <button class="icon-button" aria-label="關閉購物車" @click="$emit('close')">
                    ×
                </button>
            </div>

            <p v-if="items.length === 0" class="empty-cart">購物車是空的</p>

            <div v-else class="cart-items">
                <article v-for="item in items" :key="item.product.id" class="cart-item">
                    <div class="cart-item-image" aria-hidden="true">圖片</div>
                    <div class="cart-item-details">
                        <div class="cart-item-topline">
                            <h3 class="cart-item-title">{{ item.product.name }}</h3>
                            <button
                                class="remove-button"
                                type="button"
                                @click="$emit('request-remove', item)"
                            >
                                移除
                            </button>
                        </div>
                        <p class="cart-item-price">NT$ {{ formatCurrency(item.product.price) }}</p>
                        <div class="quantity-controls">
                            <button
                                class="quantity-btn"
                                type="button"
                                aria-label="減少數量"
                                @click="$emit('change-quantity', item.product.id, -1)"
                            >
                                −
                            </button>
                            <input
                                class="quantity-input"
                                type="number"
                                min="1"
                                step="1"
                                :value="item.quantity"
                                aria-label="商品數量"
                                @change="$emit('update-quantity', item.product.id, $event.target.value)"
                            >
                            <button
                                class="quantity-btn"
                                type="button"
                                aria-label="增加數量"
                                @click="$emit('change-quantity', item.product.id, 1)"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </article>
            </div>

            <div class="cart-total">
                <div>
                    <span>總計</span>
                    <strong>NT$ {{ formatCurrency(totalPrice) }}</strong>
                </div>
                <button
                    class="button button-checkout"
                    :disabled="items.length === 0 || isCheckingOut"
                    @click="$emit('checkout')"
                >
                    {{ isCheckingOut ? '結帳處理中...' : '結帳' }}
                </button>
            </div>
        </aside>
    `
};

const ConfirmDialog = {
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

const ToastNotifications = {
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

const App = {
    components: {
        ProductSearch,
        ProductList,
        CartSidebar,
        ConfirmDialog,
        ToastNotifications
    },
    setup() {
        const {
            isLoading,
            error,
            searchTerm,
            filteredProducts,
            loadProducts
        } = useProducts();
        const cart = useCart();
        const { notifications, notify } = useNotifications();
        const { dialog, openDialog, closeDialog, confirmDialog } = useDialog();
        const isCartOpen = ref(false);
        const isCheckingOut = ref(false);

        const addProductToCart = (product) => {
            cart.addToCart(product);
            notify(`${product.name} 已加入購物車`);
        };

        const requestRemoveItem = (item) => {
            openDialog({
                title: '移除商品',
                message: `確定要從購物車移除「${item.product.name}」嗎？`,
                confirmLabel: '移除',
                isDanger: true,
                onConfirm: () => {
                    cart.removeFromCart(item.product.id);
                    notify(`${item.product.name} 已從購物車移除`, 'info');
                }
            });
        };

        const requestCheckout = () => {
            if (cart.cartItems.value.length === 0) {
                notify('購物車是空的', 'warning');
                return;
            }

            openDialog({
                title: '確認結帳',
                message: `即將結帳 ${cart.totalQuantity.value} 件商品，總金額 NT$ ${formatCurrency(cart.totalPrice.value)}。`,
                confirmLabel: '確認結帳',
                onConfirm: async () => {
                    isCheckingOut.value = true;
                    await new Promise((resolve) => setTimeout(resolve, 900));
                    cart.clearCart();
                    isCheckingOut.value = false;
                    isCartOpen.value = false;
                    notify('結帳成功！感謝您的購買。');
                }
            });
        };

        const handleDocumentClick = (event) => {
            if (!isCartOpen.value) {
                return;
            }

            if (
                event.target.closest('.cart-sidebar') ||
                event.target.closest('.cart-trigger')
            ) {
                return;
            }

            isCartOpen.value = false;
        };

        onMounted(() => {
            loadProducts();
            document.addEventListener('click', handleDocumentClick);
        });

        onUnmounted(() => {
            document.removeEventListener('click', handleDocumentClick);
        });

        return {
            isLoading,
            error,
            searchTerm,
            filteredProducts,
            notifications,
            dialog,
            isCartOpen,
            isCheckingOut,
            ...cart,
            addProductToCart,
            requestRemoveItem,
            requestCheckout,
            closeDialog,
            confirmDialog
        };
    },
    template: `
        <div>
            <div class="shell">
                <header class="site-header">
                    <div>
                        <p class="eyebrow">Vue Commerce</p>
                        <h1>精品商店</h1>
                    </div>
                    <button class="cart-trigger" type="button" @click="isCartOpen = true">
                        <span aria-hidden="true">購物車</span>
                        <strong>{{ totalQuantity }}</strong>
                    </button>
                </header>

                <main>
                    <ProductSearch
                        v-model="searchTerm"
                        :result-count="filteredProducts.length"
                    />
                    <ProductList
                        :products="filteredProducts"
                        :is-loading="isLoading"
                        :error="error"
                        @add-to-cart="addProductToCart"
                    />
                </main>
            </div>

            <div
                class="page-overlay"
                :class="{ visible: isCartOpen }"
                aria-hidden="true"
            ></div>

            <CartSidebar
                :is-open="isCartOpen"
                :items="cartItems"
                :total-quantity="totalQuantity"
                :total-price="totalPrice"
                :is-checking-out="isCheckingOut"
                @close="isCartOpen = false"
                @checkout="requestCheckout"
                @request-remove="requestRemoveItem"
                @change-quantity="changeQuantity"
                @update-quantity="updateQuantity"
            />

            <ConfirmDialog
                :dialog="dialog"
                @cancel="closeDialog"
                @confirm="confirmDialog"
            />

            <ToastNotifications :notifications="notifications" />
        </div>
    `
};

createApp(App).mount('#app');
