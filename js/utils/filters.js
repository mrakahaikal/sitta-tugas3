Vue.filter('currency', function (value) {
    if (!value && value !== 0) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
});


Vue.filter('date', function (value) {
    if (!value) return '-';
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(value).toLocaleDateString('id-ID', options);
});