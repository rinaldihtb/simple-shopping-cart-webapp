import { computed, ref } from '../../shared/vue.js';
import {
    addProductToCartItems,
    changeCartItemQuantity,
    getCartTotalPrice,
    getCartTotalQuantity,
    removeProductFromCartItems,
    updateCartItemQuantity
} from '../../domain/cart/cartRules.js';

export function useCart() {
    const cartItems = ref([]);

    const totalQuantity = computed(() =>
        getCartTotalQuantity(cartItems.value)
    );

    const totalPrice = computed(() =>
        getCartTotalPrice(cartItems.value)
    );

    const addToCart = (product) => {
        cartItems.value = addProductToCartItems(cartItems.value, product);
    };

    const removeFromCart = (productId) => {
        cartItems.value = removeProductFromCartItems(cartItems.value, productId);
    };

    const updateQuantity = (productId, quantity) => {
        cartItems.value = updateCartItemQuantity(
            cartItems.value,
            productId,
            quantity
        );
    };

    const changeQuantity = (productId, change) => {
        cartItems.value = changeCartItemQuantity(
            cartItems.value,
            productId,
            change
        );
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
