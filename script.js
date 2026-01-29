const countToDate = new Date().setHours(new Date().getHours() + 240);
let previous;

setInterval(() => {
    const timeBetweenDates = Math.floor((countToDate - new Date()) / 1000);
    if (timeBetweenDates !== previous) {
        flipAllCards(timeBetweenDates);
        previous = timeBetweenDates;
    }
}, 250);

function flipAllCards(time) {
    const values = [
        Math.floor(time / 86400),
        Math.floor((time / 3600) % 24),
        Math.floor((time / 60) % 60),
        Math.floor(time % 60)
    ];

    const selectors = ['.days', '.hours', '.minutes', '.seconds'];
    
    selectors.forEach((selector, index) => {
        flipCard(document.querySelector(selector + ' > .flip-card'), values[index]);
    });
}

function flipCard(card, time) {
    time = String(time).padStart(2, '0');
    if (time === card.querySelector('.top').innerText) return;

    const topFlip = document.createElement('div');
    topFlip.classList.add('top-flip');
    topFlip.innerText = card.querySelector('.top').innerText;

    const bottomFlip = document.createElement('div');
    bottomFlip.classList.add('bottom-flip');
    bottomFlip.innerText = time;

    const topHalf = card.querySelector('.top');
    const bottomHalf = card.querySelector('.bottom');

    topFlip.addEventListener('animationstart', () => {
        topHalf.innerText = time;
    });

    topFlip.addEventListener('animationend', () => {
        topFlip.remove();
    });

    bottomFlip.addEventListener('animationend', () => {
        bottomHalf.innerText = time;
        bottomFlip.remove();
    });

    card.appendChild(topFlip);
    card.appendChild(bottomFlip);
}


