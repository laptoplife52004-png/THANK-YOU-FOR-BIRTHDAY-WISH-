document.getElementById('startButton').addEventListener('click', () => {
    document.getElementById('intro-section').style.display = 'none';
    document.getElementById('card-section').style.display = 'block';
});

const cards = document.querySelectorAll('.card');
let currentCardIndex = 0;

document.getElementById('nextCardButton').addEventListener('click', () => {
    if (currentCardIndex < cards.length) {
        cards[currentCardIndex].style.transform = 'rotateY(180deg)';
        currentCardIndex++;
    }

    if (currentCardIndex === cards.length) {
        setTimeout(() => {
            document.getElementById('card-section').style.display = 'none';
            document.getElementById('final-message-section').style.display = 'block';
        }, 600);
    }
});

document.getElementById('startAgainButton').addEventListener('click', () => {
    currentCardIndex = 0;
    cards.forEach(card => card.style.transform = 'none');
    
    document.getElementById('final-message-section').style.display = 'none';
    document.getElementById('intro-section').style.display = 'block';
});