import Data from "../public/assets/json/ninjas.json"

export function Counter() {
    let currentIndex = 0;

    const container = document.createElement('div');
    container.className = 'flex flex-col items-center absolute bottom-0 right-0 pb-8 pr-8';

    const counterDisplay = document.createElement('div');
    counterDisplay.innerHTML = `<span style='color: #BF6734;'>0</span>${currentIndex + 1}`;
    counterDisplay.className = 'text-8xl font-bold mb-4';

    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'flex font-[1000]';

    const prevButton = document.createElement('button');
    prevButton.textContent = '〈';
    prevButton.className = 'px-4 py-2 border border-white text-white';

    const nextButton = document.createElement('button');
    nextButton.textContent = '〉';
    nextButton.className = 'px-4 py-2 border border-white text-white';

    const updateContent = () => {
        counterDisplay.innerHTML = `<span style='color: #BF6734;'>0</span>${currentIndex + 1}`;
        
        const ninjaH2 = document.querySelector('h2');
        const ninjaP = document.querySelector('p');
        
        if (ninjaH2) ninjaH2.innerHTML = Data.ninjas[currentIndex].title;
        if (ninjaP) ninjaP.innerHTML = Data.ninjas[currentIndex].text;
    };

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + Data.ninjas.length) % Data.ninjas.length;
        updateContent();
    });

    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % Data.ninjas.length;
        updateContent();
    });

    buttonsContainer.appendChild(prevButton);
    buttonsContainer.appendChild(nextButton);

    container.appendChild(counterDisplay);
    container.appendChild(buttonsContainer);
    document.body.appendChild(container);
}