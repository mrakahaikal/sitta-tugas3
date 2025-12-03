Vue.component('status-badge', {
    template: '#tpl-badge',
    props: {
        qty: { type: Number, required: true },
        safety: { type: Number, required: true }
    },
    computed: {
        badgeClass() {
            if (this.qty === 0) return 'bg-red-100 text-red-800 border border-red-200';
            if (this.qty < this.safety) return 'bg-orange-100 text-orange-800 border border-orange-200';
            return 'bg-green-100 text-green-800 border border-green-200';
        },
        label() {
            if (this.qty === 0) return 'KOSONG';
            if (this.qty < this.safety) return 'MENIPIS';
            return 'AMAN';
        }
    }
});