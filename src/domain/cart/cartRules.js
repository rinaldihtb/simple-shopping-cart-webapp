const MINIMUM_QUANTITY = 1;

export function getCartTotalQuantity(cartItems) {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotalPrice(cartItems) {
    return cartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
    );
}

export function normalizeQuantity(quantity) {
    const normalizedQuantity = Number.parseInt(quantity, 10);

    if (Number.isNaN(normalizedQuantity) || normalizedQuantity < MINIMUM_QUANTITY) {
        return MINIMUM_QUANTITY;
    }

    return normalizedQuantity;
}

export function addProductToCartItems(cartItems, product) {
    const existingItem = cartItems.find((item) => item.product.id === product.id);

    if (!existingItem) {
        return [
            ...cartItems,
            {
                product,
                quantity: MINIMUM_QUANTITY
            }
        ];
    }

    return cartItems.map((item) => {
        if (item.product.id !== product.id) {
            return item;
        }

        return {
            ...item,
            quantity: item.quantity + 1
        };
    });
}

export function removeProductFromCartItems(cartItems, productId) {
    return cartItems.filter((item) => item.product.id !== productId);
}

export function updateCartItemQuantity(cartItems, productId, quantity) {
    const nextQuantity = normalizeQuantity(quantity);

    return cartItems.map((item) => {
        if (item.product.id !== productId) {
            return item;
        }

        return {
            ...item,
            quantity: nextQuantity
        };
    });
}

export function changeCartItemQuantity(cartItems, productId, change) {
    const item = cartItems.find((cartItem) => cartItem.product.id === productId);

    if (!item) {
        return cartItems;
    }

    return updateCartItemQuantity(cartItems, productId, item.quantity + change);
}
