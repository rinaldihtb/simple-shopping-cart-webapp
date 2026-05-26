import { formatCurrency } from '../../../shared/formatters.js';

export const CartSidebar = {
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
    setup() {
        return {
            formatCurrency
        };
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
