const API_URL="https://api.npoint.io/433d2b54b3c3bb324e23";

const ApiService={
    async getAds() {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            // Kriz anı için yedekle
            localStorage.setItem('cached_ads', JSON.stringify(data));/*ön bellekte depolanması için*/
            return data;
        } catch (error) {
            console.warn("Bağlantı yok, yerel yedek yükleniyor...");
            return JSON.parse(localStorage.getItem('cached_ads')) || [];
        }
    },
    saveTask(task){
    let tasks = JSON.parse(localStorage.getItem('my_tasks')) || [];
    
    // Zaten eklenmiş mi kontrol et
    const isAlreadyAdded = tasks.some(t => t.id === task.id);
    
    if (isAlreadyAdded) return false; // Zaten varsa false dön

    tasks.push(task);
    localStorage.setItem('my_tasks', JSON.stringify(tasks));
    return true; // Başarıyla eklendi
    }
};