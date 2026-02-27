const UI = {
    renderAds(data) {
        const grid = document.querySelector('#ads-grid');
        grid.innerHTML = '';
        const myTasks = JSON.parse(localStorage.getItem('my_tasks')) || [];

        if (!data) return;

        const availableAds = data.filter(item => {
            return !myTasks.some(task => task.id === item.id);
        });

        const sortedData = availableAds.sort((a, b) => b.acil - a.acil);

        sortedData.forEach(item => {
            const card = document.createElement('div');
            card.className = `card ${item.acil ? 'urgent' : ''}`;
            
            // Konumu Google Maps linkine dönüştürüyoruz
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.konum)}`;

            card.innerHTML = `
                <div class="card-header">
                    <span class="badge badge-category">${item.kategori.toUpperCase()}</span>
                    ${item.acil ? '<span class="badge badge-urgent">ACİL DURUM</span>' : ''}
                </div>
                <h3>${item.baslik}</h3>
                <p>${item.detay}</p>
                <div class="card-meta">
                    <span>📍 ${item.konum}</span>
                    <a href="${mapsUrl}" target="_blank" class="map-link">Haritada Gör</a>
                </div>
                <button class="btn-claim" data-id="${item.id}">Görev Olarak Üstlen</button>
            `;
            grid.appendChild(card);
        });
    },

    myTaskList() {
        const taskContainer = document.querySelector('#task-list');
        const myTasks = JSON.parse(localStorage.getItem('my_tasks')) || [];
        taskContainer.innerHTML = '';
        
        myTasks.forEach(task => {
            const taskItem = document.createElement('div');
            // Üstlenilen görevleri daha kompakt bir listede gösteriyoruz
            taskItem.className = `task-item-simple ${task.acil ? 'urgent' : ''}`;
            taskItem.innerHTML = `
                <div>
                    <strong>${task.baslik}</strong> <br>
                    <small>📍 ${task.konum}</small>
                </div>
            `;
            taskContainer.appendChild(taskItem);
        });
    },

    toggleBanner(isOffline) {
        const banner = document.querySelector('#offline-banner');
        isOffline ? banner.classList.remove('hidden') : banner.classList.add('hidden');
    },

    setActiveButton(activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    },

    // Menü kontrolü için daha sağlam bir yapı
    initHamburger() {
        const hamburger = document.querySelector('.hamburger');
        const filterButtons = document.querySelector('#filter-buttons');
        if(hamburger) {
            hamburger.onclick = () => {
                filterButtons.classList.toggle('menu-open');
            };
        }
    }
}