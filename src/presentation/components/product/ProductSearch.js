export const ProductSearch = {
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
