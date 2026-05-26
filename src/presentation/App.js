import { onMounted, onUnmounted, ref } from '../shared/vue.js';
import { formatCurrency } from '../shared/formatters.js';
import { useCart } from '../application/cart/useCart.js';
import { useDialog } from '../application/ui/useDialog.js';
import { useNotifications } from '../application/ui/useNotifications.js';
import { useProducts } from '../application/products/useProducts.js';
import { CartSidebar } from './components/cart/CartSidebar.js';
import { ConfirmDialog } from './components/common/ConfirmDialog.js';
import { ToastNotifications } from './components/common/ToastNotifications.js';
import { ProductList } from './components/product/ProductList.js';
import { ProductSearch } from './components/product/ProductSearch.js';
import { SiteHeader } from './layout/SiteHeader.js';

export const App = {
    components: {
        CartSidebar,
        ConfirmDialog,
        ProductList,
        ProductSearch,
        SiteHeader,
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
                <SiteHeader
                    :total-quantity="totalQuantity"
                    @open-cart="isCartOpen = true"
                />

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
