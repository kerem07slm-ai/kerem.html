let cartItems = 0;

// Sayfa yüklendiğinde bildirim izni iste
window.onload = () => {
    if ("Notification" in window) {
        Notification.requestPermission().then(permission => {
            document.getElementById('status-bar').innerText = 
                permission === "granted" ? "Bildirimler Aktif ✅" : "Bildirim İzni Verilmedi ❌";
        });
    }
};

function buyProduct(productName) {
    // Sepeti güncelle
    cartItems++;
    document.getElementById('cart-count').innerText = cartItems;

    // Bildirim Gönder
    sendNotification(productName);
}

function sendNotification(productName) {
    if (Notification.permission === "granted") {
        const options = {
            body: `${productName} başarıyla satın alındı! Paketiniz hazırlanıyor.`,
            icon: 'https://cdn-icons-png.flaticon.com/512/1162/1162456.png', // Örnek ikon
            vibrate: [200, 100, 200]
        };

        const n = new Notification("Yeni Sipariş Onayı!", options);

        // Bildirime tıklayınca olacaklar
        n.onclick = () => {
            window.focus();
            alert("Sipariş detaylarına gidiliyor...");
        };
    } else {
        alert(`${productName} alındı! (Bildirim izni vermediğin için mesaj gelmedi)`);
    }
}
