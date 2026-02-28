// Configuración inicial
const bgMusic = document.getElementById('bgMusic');
const loveBtn = document.getElementById('loveBtn');
const heartsContainer = document.getElementById('heartsContainer');
const initialContent = document.getElementById('initialContent');
const mainContent = document.getElementById('mainContent');
const heartFinalContainer = document.getElementById('heartFinalContainer');
const photosTrack = document.getElementById('photosTrack');
const heartShape = document.getElementById('heartShape');
const loveLetterFinal = document.getElementById('loveLetterFinal');
const rainContainer = document.getElementById('rainContainer');
const selectedPhotosContainer = document.getElementById('selectedPhotos');

let isMusicPlaying = false;
let isScrolling = false;
let scrollComplete = false;
let selectedPhotos = []; // Fotos seleccionadas por ella
let photoCards = []; // Referencia a todas las fotos

// URLs de imágenes (más de 10 fotos)
const photoUrls = [
    'assets/images/amor.jpg',
    'assets/images/amor1.jpg',
    'assets/images/amor2.jpg',
    'assets/images/amor3.jpg',
    'assets/images/amor4.jpg',
    'assets/images/amor5.jpg',
    'assets/images/amor6.jpg',
    'assets/images/amor7.jpg',
    'assets/images/amor8.jpg',
    'assets/images/amor9.jpg',
    'assets/images/amor10.jpg'
];

// Inicializar
window.addEventListener('load', () => {
    playMusic();
    generateHeartsInterval();
    createPhotosTrack();
});

// Crear pistas de fotos
function createPhotosTrack() {
    photoUrls.forEach((url, index) => {
        const photoCard = document.createElement('div');
        photoCard.className = 'photo-card entered';
        photoCard.innerHTML = `<img src="${url}" alt="Foto">`;
        photoCard.style.animationDelay = (index * 0.1) + 's';
        
        // Agregar click listener
        photoCard.addEventListener('click', (e) => {
            e.stopPropagation();
            selectPhoto(photoCard, index, url);
        });
        
        photosTrack.appendChild(photoCard);
        photoCards.push({ element: photoCard, index: index, url: url });
    });
}

// Seleccionar una foto durante el scroll
function selectPhoto(photoCard, index, url) {
    if (selectedPhotos.length < 4 && !selectedPhotos.some(p => p.index === index)) {
        selectedPhotos.push({ index: index, url: url });
        
        // Hacer que la foto baje
        photoCard.style.transform = 'translateY(80px)';
        photoCard.style.opacity = '0.7';
        photoCard.style.pointerEvents = 'none';
        
        // Efecto visual
        createPhotoSelectionEffect(photoCard);
    }
}

// Efecto visual cuando se selecciona una foto
function createPhotoSelectionEffect(photoCard) {
    const rect = photoCard.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Crear pequeños corazones que vuelan
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '1.5rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '20';
        
        const angle = (i / 8) * Math.PI * 2;
        const velocity = 3 + Math.random() * 3;
        
        let x = centerX;
        let y = centerY;
        let t = 0;
        
        const animateHeart = setInterval(() => {
            t += 0.05;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            x += vx;
            y += vy + t * 0.1;
            
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            heart.style.opacity = Math.max(0, 1 - t / 1.2);
            
            if (t > 1.2) {
                clearInterval(animateHeart);
                heart.remove();
            }
        }, 30);
        
        document.body.appendChild(heart);
    }
}

// Botón Me Amas
loveBtn.addEventListener('click', () => {
    initialContent.style.display = 'none';
    mainContent.style.display = 'flex';
    startPhotoScroll();
});

// Iniciar scroll automático de fotos
function startPhotoScroll() {
    if (isScrolling) return;
    
    isScrolling = true;
    let scrollAmount = 0;
    const scrollContainer = document.querySelector('.photos-scroll');
    const totalScrollWidth = photosTrack.scrollWidth - scrollContainer.offsetWidth;
    const scrollStep = 5;
    const scrollInterval = 50;
    
    const scroll = setInterval(() => {
        scrollAmount += scrollStep;
        photosTrack.style.transform = `translateX(-${scrollAmount}px)`;
        
        const progress = scrollAmount / totalScrollWidth;
        updatePhotosPosition(progress);
        
        if (scrollAmount >= totalScrollWidth) {
            clearInterval(scroll);
            isScrolling = false;
            scrollComplete = true;
            
            setTimeout(() => {
                showFinalHeart();
            }, 500);
        }
    }, scrollInterval);
}

// Actualizar posición de fotos mientras scrollean
function updatePhotosPosition(progress) {
    photoCards.forEach((photoObj, index) => {
        const card = photoObj.element;
        const cardPosition = (index * 320) / (photoUrls.length * 320);
        const relativeProgress = progress - cardPosition;
        
        if (relativeProgress > 0 && relativeProgress < 0.5) {
            const translateY = (relativeProgress * 2) * 100;
            const scale = 1 - (relativeProgress * 2) * 0.3;
            
            // No sobrescribir si ya fue seleccionada
            if (!selectedPhotos.some(p => p.index === photoObj.index)) {
                card.style.transform = `translateY(${translateY}px) scale(${scale})`;
                card.style.opacity = 1 - (relativeProgress * 2);
            }
        }
    });
}

// Mostrar corazón final
function showFinalHeart() {
    mainContent.style.display = 'none';
    heartFinalContainer.style.display = 'flex';
    
    createHeartShape();
    animatePhotosIntoHeart();

    // comenzar lluvia continua en cuanto aparece el corazón
    createMassRainWithUnselected();
}

// Crear forma de corazón con las fotos
function createHeartShape() {
    heartShape.innerHTML = '';
    
    // Forma de corazón (contorno) sin relleno
    const heartPoints = [
        [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
        [2, 2], [8, 2],
        [2, 3], [9, 3],
        [1, 4], [10, 4],
        [1, 5], [10, 5],
        [1, 6], [10, 6],
        [2, 7], [9, 7],
        [3, 8], [8, 8],
        [4, 9], [7, 9],
        [5, 10]
    ];
    
    let photoIndex = 0;
    const containerSize = heartShape.offsetWidth || 1000;
    const spacingX = containerSize / 12;
    const spacingY = containerSize / 12;
    
    heartPoints.forEach((pos, idx) => {
        if (photoIndex >= photoUrls.length) photoIndex = 0;
        
        const heartPhoto = document.createElement('div');
        heartPhoto.className = 'heart-photo flowing';
        heartPhoto.innerHTML = `<img src="${photoUrls[photoIndex]}" alt="">`;
        
        const size = 120; // Fotos más grandes para crear borde grueso
        heartPhoto.style.width = size + 'px';
        heartPhoto.style.height = size + 'px';
        
        // Centrar correctamente las fotos en la malla
        const centerOffset = containerSize / 2;
        const x = (pos[0] - 5.5) * spacingX + centerOffset - size / 2;
        const y = (pos[1] - 5.5) * spacingY + centerOffset - size / 2;
        heartPhoto.style.left = x + 'px';
        heartPhoto.style.top = y + 'px';
        heartPhoto.style.animationDelay = (idx * 0.03) + 's';
        
        heartShape.appendChild(heartPhoto);
        photoIndex++;
    });
}

// Animar fotos hacia el corazón
function animatePhotosIntoHeart() {
    const scrollContainer = document.querySelector('.photos-scroll');
    
    photoCards.forEach((photoObj, index) => {
        setTimeout(() => {
            const card = photoObj.element;
            const rect = card.getBoundingClientRect();
            const scrollRect = scrollContainer.getBoundingClientRect();
            
            const startX = rect.left - scrollRect.left;
            const startY = rect.top - scrollRect.top;
            
            const endX = window.innerWidth / 2 - scrollContainer.offsetWidth / 2;
            const endY = window.innerHeight / 2 - scrollContainer.offsetHeight / 2;
            
            card.style.setProperty('--start-x', (endX - startX) + 'px');
            card.style.setProperty('--start-y', (endY - startY) + 'px');
            card.classList.add('flowing');
        }, index * 50);
    });
    
    // después de que todas las fotos han llegado, darles pulso suave
    setTimeout(() => {
        const heartPhotos = heartShape.querySelectorAll('.heart-photo');
        heartPhotos.forEach(p => p.classList.add('settled'));
        setupLetterInteraction();
        startLetterRain();
    }, 3500);
}

// Configurar interacción de la carta
function setupLetterInteraction() {
    loveLetterFinal.addEventListener('click', () => {
        // Solo abrir, no cerrar
        if (!loveLetterFinal.classList.contains('opened')) {
            loveLetterFinal.classList.add('opened');
            heartFinalContainer.classList.add('opened');
            displaySelectedPhotos();
            createMassRainWithUnselected();
        }
    });
}

// Mostrar las 4 fotos seleccionadas dentro de la carta
function displaySelectedPhotos() {
    selectedPhotosContainer.innerHTML = '';
    
    selectedPhotos.forEach(photo => {
        const photoDiv = document.createElement('div');
        photoDiv.className = 'selected-photo-item';
        photoDiv.innerHTML = `<img src="${photo.url}" alt="Foto seleccionada">`;
        selectedPhotosContainer.appendChild(photoDiv);
    });
}




// Lluvia con fotos no seleccionadas
function createMassRainWithUnselected() {
    const elements = ['❤️', '💕', '💖', '💗', '🌹', '🌺', '🌻', '💐'];
    const teAmoTexts = ['Te Amo', 'Mi Amor', 'TE AMO'];
    
    // Fotos no seleccionadas
    const unselectedPhotos = photoUrls.filter((url, idx) => 
        !selectedPhotos.some(p => p.index === idx)
    );
    
    const createRainElement = () => {
        let element;
        const randomType = Math.random();
        
        if (randomType < 0.2) {
            // 20% texto "te amo"
            const textDiv = document.createElement('div');
            textDiv.className = 'rain-element rain-text';
            textDiv.textContent = teAmoTexts[Math.floor(Math.random() * teAmoTexts.length)];
            element = textDiv;
        } else if (randomType < 0.4 && unselectedPhotos.length > 0) {
            // 20% fotos no seleccionadas
            const photoDiv = document.createElement('div');
            photoDiv.className = 'rain-element rain-photo';
            const randomPhoto = unselectedPhotos[Math.floor(Math.random() * unselectedPhotos.length)];
            photoDiv.style.backgroundImage = `url('${randomPhoto}')`;
            photoDiv.style.backgroundSize = 'cover';
            photoDiv.style.width = '60px';
            photoDiv.style.height = '60px';
            photoDiv.style.borderRadius = '8px';
            element = photoDiv;
        } else {
            // 60% corazones y flores
            const rainDiv = document.createElement('div');
            rainDiv.className = 'rain-element rain-heart';
            rainDiv.textContent = elements[Math.floor(Math.random() * elements.length)];
            element = rainDiv;
        }
        
        const randomX = Math.random() * window.innerWidth;
        const randomDuration = 2 + Math.random() * 2;
        
        element.style.left = randomX + 'px';
        element.style.top = '-50px';
        element.style.animation = `rainFall ${randomDuration}s linear forwards`;
        
        rainContainer.appendChild(element);
        
        setTimeout(() => element.remove(), randomDuration * 1000);
        setTimeout(createRainElement, 50);
    };
    
    createRainElement();
}

// Lluvia inicial de la carta
function startLetterRain() {
    const elements = ['❤️', '💕', '💖', '💗'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const rainDiv = document.createElement('div');
            rainDiv.className = 'rain-element rain-heart';
            rainDiv.textContent = elements[Math.floor(Math.random() * elements.length)];
            
            const randomX = Math.random() * window.innerWidth;
            const randomDuration = 2;
            
            rainDiv.style.left = randomX + 'px';
            rainDiv.style.top = '-50px';
            rainDiv.style.animation = `rainFall ${randomDuration}s linear forwards`;
            
            rainContainer.appendChild(rainDiv);
            
            setTimeout(() => rainDiv.remove(), randomDuration * 1000);
        }, i * 300);
    }
}

// Función para reproducir música
function playMusic() {
    bgMusic.volume = 0.3;
    bgMusic.play().then(() => {
        isMusicPlaying = true;
    }).catch(error => {
        console.log('Autoplay bloqueado.');
    });
}

// Generar corazones cayendo
function createHeart() {
    const heart = document.createElement('div');
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.className = 'heart';
    
    const randomX = Math.random() * window.innerWidth;
    const randomDelay = Math.random() * 0.5;
    const randomDuration = 3 + Math.random() * 2;
    
    heart.style.left = randomX + 'px';
    heart.style.top = '-50px';
    heart.style.animation = `fall ${randomDuration}s linear ${randomDelay}s forwards`;
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), (randomDuration + randomDelay) * 1000);
}

// Generar corazones continuamente
function generateHeartsInterval() {
    setInterval(() => {
        if (Math.random() > 0.4) {
            createHeart();
        }
    }, 1000);
}

// Permitir reproducción de música con clic del usuario
document.addEventListener('click', () => {
    if (!isMusicPlaying) {
        bgMusic.play().catch(error => {
            console.log('Error al reproducir música');
        });
    }
});

// Función para reproducir música
function playMusic() {
    bgMusic.volume = 0.3;
    bgMusic.play().then(() => {
        isMusicPlaying = true;
    }).catch(error => {
        console.log('Autoplay bloqueado.');
    });
}

// Generar corazones cayendo
function createHeart() {
    const heart = document.createElement('div');
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.className = 'heart';
    
    const randomX = Math.random() * window.innerWidth;
    const randomDelay = Math.random() * 0.5;
    const randomDuration = 3 + Math.random() * 2;
    
    heart.style.left = randomX + 'px';
    heart.style.top = '-50px';
    heart.style.animation = `fall ${randomDuration}s linear ${randomDelay}s forwards`;
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), (randomDuration + randomDelay) * 1000);
}

// Generar corazones continuamente
function generateHeartsInterval() {
    setInterval(() => {
        if (Math.random() > 0.4) {
            createHeart();
        }
    }, 1000);
}

// Permitir reproducción de música con clic del usuario
document.addEventListener('click', () => {
    if (!isMusicPlaying) {
        bgMusic.play().catch(error => {
            console.log('Error al reproducir música');
        });
    }
});

