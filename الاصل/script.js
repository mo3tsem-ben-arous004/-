document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    if (name && email && message) {
        document.querySelector('.form-status').innerText = '✅ تم إرسال رسالتك بنجاح! سنعود إليك قريبًا.';
        this.reset();
    } else {
        document.querySelector('.form-status').innerText = '❌ يرجى تعبئة جميع الحقول.';
    }
});