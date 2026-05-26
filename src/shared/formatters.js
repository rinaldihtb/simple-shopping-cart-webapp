export const formatCurrency = (value) =>
    new Intl.NumberFormat('zh-TW').format(value);
