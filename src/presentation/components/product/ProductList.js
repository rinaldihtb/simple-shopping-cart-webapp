import { ProductCard } from './ProductCard.js';

export const ProductList = {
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
