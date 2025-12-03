Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: {
        items: Array,
        paketList: Array,
        pengirimanList: Array
    },
    data() {
        return {
            searchQuery: '',
            hasSearched: false,
            searchResult: null,

            // State Form
            showForm: false,
            selectedPaketKode: '',
            formData: {
                noDO: '',
                nim: '',
                nama: '',
                ekspedisi: '',
                tanggalKirim: '',
                paket: '',
                total: 0
            },

            // State Update Tracking Kecil
            showTrackingForm: false,
            newTrackingLog: ''
        };
    },
    computed: {
        selectedPaketDetail() {
            if (!this.selectedPaketKode) return null;
            return this.paketList.find(p => p.kode === this.selectedPaketKode);
        }
    },
    methods: {
        performSearch() {
            if (!this.searchQuery) return;
            this.hasSearched = true;
            this.searchResult = null;
            this.showTrackingForm = false;

            const query = this.searchQuery.toLowerCase();

            // Loop array tracking
            // Struktur data JSON: [ {"DO2025-001": {...}}, {"DO2025-002": {...}} ]
            for (let item of this.items) {
                const noDO = Object.keys(item)[0]; // Ambil key (misal: DO2025-001)
                const data = item[noDO];           // Ambil value objectnya

                // Cek apakah No DO cocok ATAU NIM cocok
                if (noDO.toLowerCase().includes(query) || data.nim.includes(query)) {
                    this.searchResult = {
                        noDO: noDO,
                        data: data // Reference ke object asli biar bisa reaktif saat update tracking
                    };
                    break; // Ketemu satu, stop
                }
            }
        },

        clearSearch() {
            this.searchQuery = '';
            this.hasSearched = false;
            this.searchResult = null;
        },

        // [cite: 153-154] Buka Form & Generate Auto Number
        openForm() {
            this.showForm = true;
            this.selectedPaketKode = '';

            // Logic Auto Number DO (DO + Tahun + Sequence)
            const year = new Date().getFullYear();
            let maxSeq = 0;

            this.items.forEach(item => {
                const key = Object.keys(item)[0]; // "DO2025-0001"
                if (key.startsWith(`DO${year}`)) {
                    const seqPart = parseInt(key.split('-')[1]);
                    if (seqPart > maxSeq) maxSeq = seqPart;
                }
            });

            // Pad number, misal 1 jadi 001 [cite: 159-160]
            const nextSeq = String(maxSeq + 1).padStart(3, '0'); // Sesuaikan dengan soal "001"

            this.formData = {
                noDO: `DO${year}-${nextSeq}`,
                nim: '',
                nama: '',
                ekspedisi: '',
                tanggalKirim: new Date().toISOString().slice(0, 10), // Default hari ini
                paket: '',
                total: 0,
                status: 'Dikemas', // Default status awal
                perjalanan: []
            };
        },

        // Simpan DO Baru
        saveNewDO() {
            // Validasi Sederhana
            if (!this.formData.nim || !this.formData.nama || !this.selectedPaketKode) {
                alert("Mohon lengkapi data wajib (NIM, Nama, Paket)");
                return;
            }

            // Isi data detail paket
            const paket = this.selectedPaketDetail;
            this.formData.paket = paket.kode;
            this.formData.total = paket.harga;

            // Tambah history pertama
            this.formData.perjalanan.push({
                waktu: new Date().toLocaleString('id-ID'),
                keterangan: 'Pesanan dibuat / Menunggu kurir'
            });

            // Bungkus sesuai format JSON soal: { "DO-XXX": { ... } }
            const newEntry = {};
            newEntry[this.formData.noDO] = { ...this.formData };

            // Push ke Array Props (Mutable approach for simple Vue app)
            this.items.push(newEntry);

            alert(`DO Berhasil dibuat: ${this.formData.noDO}`);
            this.showForm = false;

            // Auto search DO yang baru dibuat biar user langsung liat
            this.searchQuery = this.formData.noDO;
            this.performSearch();
        },

        // [cite: 171-172] Update Tracking
        saveTrackingLog() {
            if (!this.newTrackingLog) return;

            // Tambahkan ke array perjalanan item yang sedang aktif dilihat
            this.searchResult.data.perjalanan.unshift({ // Unshift biar paling atas (terbaru)
                waktu: new Date().toLocaleString('id-ID'),
                keterangan: this.newTrackingLog
            });

            this.newTrackingLog = '';
            this.showTrackingForm = false;
        }
    }
});