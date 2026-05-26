import { formatCurrency } from '../../../shared/formatters.js';

export const ProductCard = {
    props: {
        product: {
            type: Object,
            required: true
        }
    },
    emits: ['add-to-cart'],
    setup() {
        return {
            formatCurrency
        };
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
