// ایموجی‌های کارت‌ها
const symbols = ["🍉","🔥","⭐","⚡","🎵","🌙","🍀","🎲"];
let cards = [...symbols, ...symbols]; // 16 کارت

// مخلوط کردن کارت‌ها
cards.sort(() => Math.random() - 0.5);

const gameBoard = document.getElementById("game");
let firstCard = null;
let secondCard = null;
let lock = true; 
let moves = 0;
let timer = 0;
let matchedCount = 0;

// تایمر
setInterval(() => {
    timer++;
    document.getElementById("timer").innerText = `⏱ زمان: ${timer} ثانیه`;
}, 1000);

// ساخت کارت‌ها
cards.forEach((symbol) => {
    let card = document.createElement("div");
    card.className = "card";
    card.dataset.value = symbol;
    card.innerHTML = symbol;
    gameBoard.appendChild(card);
});

// کارت‌ها ابتدا یک‌بار دیده می‌شن
setTimeout(() => {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("revealed"));
    document.querySelectorAll(".card").forEach(c => c.innerHTML = "");
    lock = false;
}, 2000);

// نمایش اولیه
document.querySelectorAll(".card").forEach(c => c.classList.add("revealed"));

// کلیک رو کارت‌ها
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        if (lock || card.classList.contains("matched") || card === firstCard) return;

        if (!card.classList.contains("revealed")) {
            card.classList.add("revealed");
            card.innerHTML = card.dataset.value;
        }

        if (!firstCard) {
            firstCard = card;
        } else {
            secondCard = card;
            lock = true;
            moves++;
            document.getElementById("moves").innerText = `🔁 حرکات: ${moves}`;

            if (firstCard.dataset.value === secondCard.dataset.value) {
                firstCard.classList.add("matched");
                secondCard.classList.add("matched");
                matchedCount++;
                resetSelection();

                // بازی تمام شد
                if (matchedCount === 8) {
                    setTimeout(() => {
                        alert(`🎉 بردی!\nزمان: ${timer} ثانیه\nحرکات: ${moves}`);
                    }, 300);
                }

            } else {
                setTimeout(() => {
                    firstCard.classList.remove("revealed");
                    firstCard.innerHTML = "";

                    secondCard.classList.remove("revealed");
                    secondCard.innerHTML = "";

                    resetSelection();
                }, 1000);
            }
        }
    });
});

function resetSelection() {
    firstCard = null;
    secondCard = null;
    lock = false;
}
