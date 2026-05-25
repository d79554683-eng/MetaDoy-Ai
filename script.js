function processBuy() {
    let btn = document.getElementById('buyButton');

    if (btn.innerHTML === "Buy Plan") {
        btn.innerHTML = "Success!";
        btn.style.backgroundColor = "#2ecc71";
        alert("Оплата прошла!");
    } else {
        alert("Вы уже купили этот план!");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const textElements = document.querySelectorAll(".about-info h2, .about-info p");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.1
    });

    textElements.forEach(element => observer.observe(element));
});

       document.getElementById('supportForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Отчёт отправлен! Спасибо за помощь.');
            this.reset();
        });