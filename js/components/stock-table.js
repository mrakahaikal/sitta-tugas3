Vue.component('ba-stock-table', {
    template: '#tpl-stock', // Mengacu ke template di index.html [cite: 58]

    // Props menerima data dari parent (app.js)
    props: {
        items: {
            type: Array,
            required: true
        },
        upbjjList: Array,
        kategoriList: Array
    },

    data() {
        return {

            filter: {
                search: '',
                upbjj: '',
                kategori: '',
                onlyRestock: false // Filter stok < safety
            },
            sortKey: 'judul',
            sortAsc: true,

            // State untuk Form Modal
            showForm: false,
            formMode: 'create', // 'create' atau 'edit'
            formData: {
                kode: '', judul: '', kategori: '', upbjj: '',
                lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: ''
            }
        };
    },

    computed: {
        filteredItems() {
            let result = this.items;

            // 1. Filter UPBJJ
            if (this.filter.upbjj) {
                result = result.filter(item => item.upbjj === this.filter.upbjj);
            }

            // 2. Filter Kategori
            if (this.filter.kategori) {
                result = result.filter(item => item.kategori === this.filter.kategori);
            }

            // 3. Filter Search (Judul/Kode)
            if (this.filter.search) {
                const query = this.filter.search.toLowerCase();
                result = result.filter(item =>
                    item.judul.toLowerCase().includes(query) ||
                    item.kode.toLowerCase().includes(query)
                );
            }


            if (this.filter.onlyRestock) {
                result = result.filter(item => item.qty < item.safety || item.qty === 0);
            }

            return result.sort((a, b) => {
                let modifier = this.sortAsc ? 1 : -1;
                if (a[this.sortKey] < b[this.sortKey]) return -1 * modifier;
                if (a[this.sortKey] > b[this.sortKey]) return 1 * modifier;
                return 0;
            });
        },

        // Menghitung jumlah item yang butuh restock untuk notifikasi
        restockNeededCount() {
            if (!this.items) return 0;
            return this.items.filter(item => item.qty < item.safety || item.qty === 0).length;
        }
    },

    watch: {
        // Watcher 1: Reset kategori jika UPBJJ berubah (Dependent options logic)
        'filter.upbjj': function (newVal) {
            console.log("Filter UPBJJ changed to: " + newVal);
            // Reset kategori saat ganti UPBJJ 
            this.filter.kategori = '';
        },
        // Watcher 2: Debugging saat mode form berubah
        showForm(val) {
            console.log("Form modal status:", val ? "Open" : "Closed");
        }
    },

    methods: {
        sortBy(key) {
            if (this.sortKey === key) {
                this.sortAsc = !this.sortAsc;
            } else {
                this.sortKey = key;
                this.sortAsc = true;
            }
        },

        statusBadgeClass(item) {
            if (item.qty === 0) return 'bg-red-100 text-red-800 border border-red-200'; // Kosong (Bahaya)
            if (item.qty < item.safety) return 'bg-orange-100 text-orange-800 border border-orange-200'; // Menipis (Warning)
            return 'bg-green-100 text-green-800 border border-green-200'; // Aman
        },

        statusText(item) {
            if (item.qty === 0) return 'KOSONG';
            if (item.qty < item.safety) return 'MENIPIS';
            return 'AMAN';
        },

        resetForm() {
            this.formData = {
                kode: '', judul: '', kategori: '', upbjj: '',
                lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: ''
            };
        },

        editItem(item) {
            this.formMode = 'edit';
            // Clone object agar tidak reaktif langsung ke tabel sebelum save
            this.formData = JSON.parse(JSON.stringify(item));
            this.showForm = true;
        },

        saveData() {
            // Validasi sederhana
            if (!this.formData.kode || !this.formData.judul) {
                alert("Kode dan Judul harus diisi!");
                return;
            }

            // Karena props di Vue bersifat one-way down, kita TIDAK boleh memodifikasi this.items langsung di sini.
            // Tapi karena items adalah Array (Object), perubahan properti di dalamnya akan terlihat.
            // Namun cara "Benar" (best practice) adalah memanipulasi data di parent (app.js).

            // Untuk tugas ini, kita manipulasi array props secara langsung (mutable) 
            // karena struktur App.js kita sederhana, TAPI lebih baik kita cari index-nya.

            const index = this.items.findIndex(i => i.kode === this.formData.kode);

            if (this.formMode === 'create') {
                if (index !== -1) {
                    alert("Kode bahan ajar sudah ada!");
                    return;
                }
                // Push ke array props (Vue 2 akan mendeteksi push)
                this.items.push({ ...this.formData });
            } else {
                // Update
                if (index !== -1) {
                    // Gunakan Vue.set atau splice agar reaktif
                    this.items.splice(index, 1, { ...this.formData });
                }
            }

            this.showForm = false;
            this.resetForm();
        },

        confirmDelete(item) {
            if (confirm(`Apakah Anda yakin ingin menghapus ${item.judul}?`)) {
                const index = this.items.indexOf(item);
                if (index > -1) {
                    this.items.splice(index, 1);
                }
            }
        }
    }
});