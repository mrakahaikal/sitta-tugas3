Vue.component('order-form', {
    template: '#tpl-order',
    props: ['paket', 'ekspedisi'],
    data() {
        return {
            form: {
                nama: '',
                alamat: '',
                paketKode: '',
                ekspedisiKode: ''
            },
            showSuccessModal: false
        };
    },
    computed: {
        selectedPaket() {
            return this.paket.find(p => p.kode === this.form.paketKode);
        },
        selectedEkspedisi() {
            return this.ekspedisi.find(e => e.kode === this.form.ekspedisiKode);
        },
        grandTotal() {
            const shippingCost = this.form.ekspedisiKode ? 15000 : 0;
            const productCost = this.selectedPaket ? this.selectedPaket.harga : 0;
            return productCost + shippingCost;
        }
    },
    methods: {
        submitOrder() {
            if (!this.form.nama || !this.form.paketKode || !this.form.ekspedisiKode) {
                alert("Mohon lengkapi data pemesanan!");
                return;
            }
            // Simulasi sukses
            this.showSuccessModal = true;
        },
        resetForm() {
            this.form = { nama: '', alamat: '', paketKode: '', ekspedisiKode: '' };
            this.showSuccessModal = false;
        }
    }
});