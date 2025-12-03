var app = new Vue({
    el: '#app',
    data: {
        // State global untuk menyimpan data dari JSON
        state: {
            stok: [],
            paket: [],
            tracking: [],
            upbjjList: [],
            kategoriList: [],
            pengirimanList: []
        },
        // State untuk tab aktif
        tab: 'stok'
    },
    created() {
        // Saat aplikasi dibuat, tarik data dari services/api.js
        console.log("App created, fetching data...");

        apiService.getAllData()
            .then(data => {
                if (data) {
                    // Masukkan data JSON ke state Vue
                    this.state.stok = data.stok;
                    this.state.paket = data.paket;
                    this.state.tracking = data.tracking;
                    this.state.upbjjList = data.upbjjList;
                    this.state.kategoriList = data.kategoriList;
                    this.state.pengirimanList = data.pengirimanList;

                    console.log("Data loaded:", this.state);
                }
            });
    }
});