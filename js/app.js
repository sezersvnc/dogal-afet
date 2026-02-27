let allAds = []; /*ads reklam dememk advertisements dan geliyor kafa karışıklığı olmasın*/ 
async function init(){
    allAds = await ApiService.getAds();
    UI.renderAds(allAds);
    UI.myTaskList();
    setupEventListeners();
}

function setupEventListeners(){
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.cat;
            UI.setActiveButton(e.target);
            
            const filtered = category === 'all'  /* seçeceğimiz kategori neler var diye bakmak isteyen içiçn koşul mekanizması*/ 
                ? allAds 
                : allAds.filter(item => item.kategori === category);
            
            UI.renderAds(filtered);
        });
    const searchInput = document.querySelector('#search-input');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allAds.filter(item => 
        item.baslik.toLowerCase().includes(term) || 
        item.konum.toLowerCase().includes(term) ||
        item.detay.toLowerCase().includes(term)
    );
    UI.renderAds(filtered);
    });
    UI.initHamburger();
});

    // "Ben Üstleniyorum" Butonları (Event Delegation)
    document.querySelector('#ads-grid').addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-claim')) {
            const id = parseInt(e.target.dataset.id);
            const task = allAds.find(item => item.id === id);
            
            if (ApiService.saveTask(task)) {
                e.target.innerText = "Üstlenildi ✅";
                UI.myTaskList();
                e.target.disabled = true;
                UI.renderAds(allAds);
                alert("Görev listenize eklendi.");
            } else {
                alert("Bu görev zaten listenizde!");
            }
        }
    });

    document.querySelector('.hamburger').addEventListener('click',UI.hambergerMenu());

    // İnternet Durumu
    window.addEventListener('online', () => {
        UI.toggleBanner(false);
        init(); // Tekrar verileri tazelemek için
    });
    window.addEventListener('offline', () => UI.toggleBanner(true));
}

init();