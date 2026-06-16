const translations = {
    en: {
        nickname: "Sylphiette (Sylphie)",
        bio: "A talented mage from the village of Buena, possessing a rare talent for silent spellcasting. Initially known for her short, vivid green hair, she later became a student at the Ranoa Academy of Magic under the name Fitz, where her hair turned a striking, pure white. Combining gentle kindness with incredible magical power, Sylphie is always ready to protect those she holds dear."
    },
    ru: {
        nickname: "Сильфиетта (Сильфи)",
        bio: "Талантливая волшебница из деревни Буэна, обладающая редким даром безмолвного колдовства. Изначально её отличали короткие ярко-зелёные волосы, однако позже, став ученицей Магической академии Раноа под именем Фитц, она обрела поразительно белоснежный цвет волос. Сочетая мягкую доброту с невероятной магической силой, Сильфи всегда готова защитить тех, кто ей дорог."
    }
};

let currentLang = 'en';
const langBtn = document.getElementById('lang-btn');

langBtn.addEventListener('click', () => {
    if (currentLang === 'en') {
        currentLang = 'ru';
        langBtn.textContent = 'RU';
    } else {
        currentLang = 'en';
        langBtn.textContent = 'EN';
    }

    const elements = document.querySelectorAll('[data-lang]');

    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        element.textContent = translations[currentLang][key];
    });
});

const playBtn = document.getElementById('play-btn');
const mainAudio = document.getElementById('main-audio');

playBtn.addEventListener('click', () => {
    if(mainAudio.paused) {
        mainAudio.play();
        playBtn.textContent = '❚❚';
    } else {
        mainAudio.pause();
        playBtn.textContent = '▶';
    }
});

const volumeSlider = document.getElementById('volume-slider');
mainAudio.volume = volumeSlider.value;
volumeSlider.addEventListener('input', () => {
    mainAudio.volume = volumeSlider.value;
});