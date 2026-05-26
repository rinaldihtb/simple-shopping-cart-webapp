export const SiteHeader = {
    props: {
        totalQuantity: {
            type: Number,
            required: true
        }
    },
    emits: ['open-cart'],
    template: `
        <header class="site-header">
            <div>
                <p class="eyebrow">Vue Commerce</p>
                <h1>精品商店</h1>
            </div>
            <button class="cart-trigger" type="button" @click="$emit('open-cart')">
                <span aria-hidden="true">購物車</span>
                <strong>{{ totalQuantity }}</strong>
            </button>
        </header>
    `
};
