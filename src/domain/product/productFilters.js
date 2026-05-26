export function filterProductsBySearch(products, searchTerm) {
    const keyword = searchTerm.trim().toLowerCase();

    if (!keyword) {
        return products;
    }

    return products.filter((product) =>
        product.name.toLowerCase().includes(keyword)
    );
}
