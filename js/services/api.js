const apiService = {
    // URL ke file JSON dummy
    url: './data/dataBahanAjar.json',

    // Fungsi untuk mengambil semua data
    async getAllData() {
        try {
            const response = await fetch(this.url);
            if (!response.ok) {
                throw new Error("Gagal mengambil data");
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching data:', error);
            return null;
        }
    }
};