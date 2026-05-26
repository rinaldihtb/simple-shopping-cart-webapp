import { computed, ref } from '../../shared/vue.js';
import { filterProductsBySearch } from '../../domain/product/productFilters.js';
import { getProducts } from '../../infrastructure/products/productRepository.js';

export function useProducts() {
    const products = ref([]);
    const isLoading = ref(false);
    const error = ref('');
    const searchTerm = ref('');

    const filteredProducts = computed(() =>
        filterProductsBySearch(products.value, searchTerm.value)
    );

    const loadProducts = async () => {
        isLoading.value = true;
        error.value = '';

        try {
            products.value = await getProducts();
        } catch {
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
