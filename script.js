// Знаходимо елементи модального вікна [cite: 40, 53]
const infoModalElement = document.getElementById('infoModal');
const infoModal = new bootstrap.Modal(infoModalElement);
const modalTitle = document.getElementById('modalTitle');
const modalBodyText = document.getElementById('modalBodyText');

// 1. Обробка натискання на кнопки "Детальніше" 
document.querySelectorAll('.btn-detail').forEach(button => {
    button.addEventListener('click', function() {
        const title = this.getAttribute('data-title'); // Читаємо заголовок
        const text = this.getAttribute('data-text');   // Читаємо текст
        
        modalTitle.innerText = title;
        modalBodyText.innerText = text;
        infoModal.show(); // Показуємо вікно [cite: 13]
    });
});

// 2. Обробка форми зворотного зв'язку 
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Забороняємо перезавантаження сторінки
        
        modalTitle.innerText = "Заявку прийнято! ✅";
        modalBodyText.innerText = "Дякуємо! Ми отримали ваше повідомлення. Наш менеджер напише вам на вказаний Email протягом години.";
        
        infoModal.show();
        contactForm.reset(); // Очищуємо форму після відправки
    });
}