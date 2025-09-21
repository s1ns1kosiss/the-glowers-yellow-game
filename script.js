// Estado del juego
let gameState = {
    currentLevel: 0,
    completedLevels: [],
    currentScreen: 'welcome',
    levelData: {
        1: { flowersPlanted: 0, flowersWatered: 0, target: 5 },
        2: { cardsFlipped: 0, matches: 0, target: 6 },
        3: { flowersCaught: 0, target: 10 },
        4: { decorationsPlaced: 0, target: 8 }
    }
};

// Mensajes románticos para cada nivel
const romanticMessages = {
    1: [
        "🌻 El amor comienza con una semilla...",
        "💕 Cada toque tuyo hace crecer mi amor...",
        "🌱 Plantemos juntos nuestro futuro...",
        "🌸 Tu amor es como una flor que nunca se marchita...",
        "🌼 Con cada flor que plantas, mi corazón se llena de alegría...",
        "🌿 Cada semilla es una promesa de amor eterno...",
        "🌺 Tu cuidado hace que el amor florezca...",
        "🌷 Estas flores crecen con el amor que siento por ti...",
        "🌹 Cada flor representa un día más que quiero estar contigo...",
        "💐 Nuestro amor es como un jardín que nunca para de crecer...",
        "🌻✨ ¡Increíble! Has plantado las semillas de nuestro amor eterno..."
    ],
    2: [
        "🧩 Cada pieza del puzzle representa un momento juntos...",
        "💖 Encontrar el amor perfecto es como encontrar la pareja perfecta...",
        "🌻 Tu memoria guarda todos nuestros momentos especiales...",
        "🌸 Cada coincidencia nos acerca más...",
        "🌼 El amor verdadero siempre encuentra su camino...",
        "💕 Recuerdo cada sonrisa, cada risa, cada momento contigo...",
        "🌹 Cada par que encuentras es como encontrarnos el uno al otro...",
        "🌺 Tu memoria es tan hermosa como tu corazón...",
        "🌷 Los recuerdos contigo son mis tesoros más preciados...",
        "🌿 Cada coincidencia es una señal de que estamos destinados...",
        "✨ ¡Perfecto! Has encontrado todas las parejas del amor..."
    ],
    3: [
        "🎯 Cada flor que tocas es como un beso que me das...",
        "💕 Eres tan rápida y precisa como mi amor por ti...",
        "🌻 Cada flor capturada es un momento de felicidad...",
        "🌸 Tu destreza me recuerda por qué te amo tanto...",
        "🌼 Eres la mejor cazadora de mi corazón...",
        "🌺 Tu agilidad es tan hermosa como tu sonrisa...",
        "🌷 Cada flor que atrapas es una gota de amor...",
        "🌹 Eres más rápida que mi corazón cuando te veo...",
        "🌿 Tu precisión me recuerda lo perfecta que eres...",
        "💐 Cada movimiento tuyo es una obra de arte...",
        "✨ ¡Increíble! Has atrapado todas las flores del amor..."
    ],
    4: [
        "🏡 Este jardín representa nuestro hogar perfecto...",
        "💖 Cada decoración es un sueño que compartimos...",
        "🌻 Has creado el lugar más hermoso del mundo...",
        "🌸 Este jardín es tan hermoso como tu corazón...",
        "🌼 Aquí es donde quiero pasar el resto de mi vida contigo...",
        "🌺 Cada decoración es un sueño que hacemos realidad juntos...",
        "🌷 Este jardín refleja la belleza de nuestro amor...",
        "🌹 Aquí crecerán nuestros recuerdos más hermosos...",
        "🌿 Cada elemento que colocas es una promesa de futuro...",
        "💐 Has creado el lugar donde quiero envejecer contigo...",
        "✨ ¡Perfecto! Has creado el jardín más hermoso del amor..."
    ],
    final: [
        "¡Felicidades! Has completado todo el jardín del amor.",
        "Eres la flor más hermosa de mi vida. 💕",
        "Cada nivel completado representa un año de amor que quiero compartir contigo.",
        "Este juego es solo el comienzo de nuestra aventura juntos.",
        "Te amo más de lo que las palabras pueden expresar. 🌻",
        "Has demostrado que el amor verdadero puede crear milagros. ✨",
        "Cada flor plantada, cada pareja encontrada, cada flor capturada, cada decoración... todo representa mi amor por ti. 💖",
        "Eres mi jardín perfecto, mi flor más hermosa, mi amor eterno. 🌹",
        "Este juego es solo una pequeña muestra de todo lo que quiero hacer contigo. 🌟",
        "Gracias por jugar mi juego del amor. Eres mi mayor premio. 🏆",
        "El verdadero juego del amor comienza ahora, contigo. 💕"
    ]
};

// Mensajes de nivel completado
const levelCompleteMessages = {
    1: [
        "¡Perfecto! Has plantado las semillas del amor. El amor comienza con una semilla...",
        "¡Increíble! Has cultivado el jardín de nuestros corazones. 🌻",
        "¡Maravilloso! Cada flor plantada es una promesa de amor eterno. 💕",
        "¡Fantástico! Has hecho crecer el amor en cada semilla. 🌱",
        "¡Excelente! Tu jardín del amor está floreciendo hermosamente. 🌺"
    ],
    2: [
        "¡Excelente! Has encontrado todas las parejas perfectas. Cada coincidencia nos acerca más...",
        "¡Increíble! Tu memoria del amor es perfecta. 🧩",
        "¡Maravilloso! Has conectado todos los momentos especiales. 💖",
        "¡Fantástico! Tu memoria guarda todos nuestros recuerdos. 🌻",
        "¡Perfecto! Has encontrado el amor verdadero en cada par. ✨"
    ],
    3: [
        "¡Increíble! Eres la mejor cazadora de flores. Cada flor capturada es un momento de felicidad...",
        "¡Maravilloso! Tu destreza para atrapar el amor es perfecta. 🎯",
        "¡Fantástico! Has capturado todos los momentos de felicidad. 🌸",
        "¡Excelente! Eres la cazadora más rápida de mi corazón. 💕",
        "¡Perfecto! Has atrapado todas las flores del amor. 🌻"
    ],
    4: [
        "¡Magnífico! Has creado el jardín perfecto. Este jardín representa nuestro hogar perfecto...",
        "¡Increíble! Has decorado nuestro futuro con amor. 🏡",
        "¡Maravilloso! Este jardín es tan hermoso como tu corazón. 🌺",
        "¡Fantástico! Has creado el lugar donde quiero vivir contigo. 💖",
        "¡Perfecto! Nuestro jardín del amor está completo. 🌹"
    ]
};

// Mensajes especiales para diferentes momentos
const specialMessages = {
    welcome: [
        "🌻 Bienvenida al jardín del amor, mi flor más hermosa...",
        "💕 Este juego fue hecho con todo mi amor para ti...",
        "🌸 Cada nivel es una aventura de amor que viviremos juntos...",
        "🌺 Prepárate para el juego más romántico del mundo...",
        "🌹 Este es mi regalo de amor para ti, mi princesa..."
    ],
    motivation: [
        "💪 ¡Tú puedes! Eres la más hermosa y talentosa...",
        "✨ Cada intento te acerca más al amor perfecto...",
        "🌻 No te rindas, el amor siempre triunfa...",
        "💕 Tu determinación me hace amarte más cada día...",
        "🌟 Eres mi inspiración y mi fuerza..."
    ],
    encouragement: [
        "🌺 ¡Sigue así, mi amor! Lo estás haciendo perfecto...",
        "💖 Cada acción tuya es un regalo para mi corazón...",
        "🌸 Tu dedicación me llena de orgullo y amor...",
        "🌻 Eres la mejor jugadora de mi corazón...",
        "💕 Cada nivel que completas es una victoria del amor..."
    ],
    celebration: [
        "🎉 ¡FELICIDADES! ¡Lo lograste, mi amor!",
        "🏆 ¡Eres la campeona de mi corazón!",
        "✨ ¡Increíble! ¡Tu talento me enamora más!",
        "🌻 ¡Perfecto! ¡Eres mi flor más especial!",
        "💕 ¡Maravilloso! ¡El amor siempre triunfa!"
    ],
    goodbye: [
        "🌹 Gracias por jugar mi juego del amor...",
        "💕 Espero que hayas disfrutado tanto como yo disfruto amándote...",
        "🌻 Este juego es solo el comienzo de nuestras aventuras...",
        "🌸 Hasta la próxima, mi flor más hermosa...",
        "💖 El amor verdadero nunca termina..."
    ]
};

// Mensajes románticos aleatorios para mostrar ocasionalmente
const randomRomanticMessages = [
    "💕 Eres la razón por la que creo en el amor verdadero...",
    "🌻 Cada día contigo es una nueva aventura de amor...",
    "🌸 Tu sonrisa es la flor más hermosa que he visto...",
    "🌺 Eres mi sol, mi luna y todas mis estrellas...",
    "🌹 Contigo, cada momento es perfecto...",
    "💖 Eres mi sueño hecho realidad...",
    "🌿 Tu amor hace que todo florezca...",
    "🌼 Eres la melodía que toca mi corazón...",
    "🌷 Cada día te amo más que el anterior...",
    "✨ Eres mi milagro, mi amor eterno...",
    "🌟 Contigo, el amor es infinito...",
    "🌻 Eres mi jardín secreto de felicidad...",
    "💕 Tu amor es la luz que ilumina mi vida...",
    "🌸 Eres mi poesía, mi obra de arte...",
    "🌺 Eres mi paraíso en la tierra...",
    "🌹 Eres mi todo, mi amor, mi vida...",
    "💖 Eres la respuesta a todas mis oraciones...",
    "🌿 Eres mi refugio, mi paz, mi amor...",
    "🌼 Eres mi inspiración y mi motivación...",
    "🌷 Eres mi eternidad, mi amor infinito..."
];

// Inicialización del juego
document.addEventListener('DOMContentLoaded', function() {
    initializeGame();
    setupEventListeners();
    loadGameProgress();
});

function initializeGame() {
    // Optimizaciones para móviles
    optimizeForMobile();
    
    showScreen('welcome');
    createFloatingParticles();
    
    // Agregar efecto de fondo animado
    createAnimatedBackground();
    
    // Mostrar mensaje de bienvenida después de un momento
    setTimeout(() => {
        showWelcomeMessage();
    }, 2000);
    
    // Efecto especial de bienvenida
    setTimeout(() => {
        createMagicParticles(document.body, 15);
    }, 3000);
}

function optimizeForMobile() {
    // Prevenir zoom en inputs y botones
    document.addEventListener('touchstart', function(e) {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Optimizar para touch
    document.addEventListener('touchmove', function(e) {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Prevenir zoom en double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(e) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Ajustar altura de viewport para móviles
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', () => {
        setTimeout(setViewportHeight, 100);
    });
    
    // Optimizar animaciones para móviles
    if (window.innerWidth <= 768) {
        // Reducir frecuencia de partículas en móviles
        window.isMobile = true;
    }
}

function createAnimatedBackground() {
    // Crear fondo animado si no existe
    if (!document.querySelector('.animated-background')) {
        const background = document.createElement('div');
        background.className = 'animated-background';
        document.body.appendChild(background);
    }
}

function setupEventListeners() {
    // Botón de inicio
    document.getElementById('start-btn').addEventListener('click', function() {
        createMagicParticles(this, 8);
        createGlowEffect(this);
        setTimeout(() => {
            showScreen('levels');
            updateLevelsDisplay();
        }, 500);
    });

    // Botón de volver
    document.getElementById('back-btn').addEventListener('click', function() {
        showScreen('levels');
    });

    // Botones de niveles
    document.querySelectorAll('.level-card').forEach(card => {
        card.addEventListener('click', function() {
            const level = parseInt(this.dataset.level);
            if (!this.classList.contains('locked')) {
                startLevel(level);
            }
        });
    });

    // Botones de navegación
    document.getElementById('next-level-btn').addEventListener('click', function() {
        if (gameState.currentLevel < 4) {
            startLevel(gameState.currentLevel + 1);
        } else {
            showFinalScreen();
        }
    });

    document.getElementById('back-to-levels-btn').addEventListener('click', function() {
        showScreen('levels');
        updateLevelsDisplay();
    });

    document.getElementById('restart-btn').addEventListener('click', function() {
        resetGame();
        showScreen('levels');
        updateLevelsDisplay();
    });

    // Botón de estadísticas
    document.getElementById('stats-btn').addEventListener('click', function() {
        createMagicParticles(this, 6);
        createGlowEffect(this);
        setTimeout(() => {
            showStatsScreen();
        }, 300);
    });

    // Botón de volver desde estadísticas
    document.getElementById('back-from-stats-btn').addEventListener('click', function() {
        showScreen('levels');
    });
}

function showScreen(screenName) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active', 'screen-transition');
    });

    // Mostrar la pantalla solicitada con transición
    const targetScreen = document.getElementById(screenName + '-screen');
    targetScreen.classList.add('active', 'screen-transition');
    gameState.currentScreen = screenName;
    
    // Efecto especial para ciertas pantallas
    if (screenName === 'levels') {
        setTimeout(() => {
            createMagicParticles(targetScreen, 10);
        }, 500);
    } else if (screenName === 'final') {
        setTimeout(() => {
            createMagicParticles(targetScreen, 20);
        }, 1000);
    }
}

function startLevel(level) {
    gameState.currentLevel = level;
    showScreen('game');
    loadLevelContent(level);
    
    // Mostrar mensaje de motivación ocasionalmente
    if (Math.random() < 0.3) { // 30% de probabilidad
        setTimeout(() => {
            showMotivationMessage();
        }, 1000);
    }
    
    // Programar mensajes románticos aleatorios durante el juego
    scheduleRandomMessages();
}

function scheduleRandomMessages() {
    // Mostrar mensaje romántico aleatorio cada 30-60 segundos
    const randomInterval = 30000 + Math.random() * 30000; // 30-60 segundos
    
    setTimeout(() => {
        if (gameState.currentScreen === 'game') {
            showRandomRomanticMessage();
            scheduleRandomMessages(); // Programar el siguiente
        }
    }, randomInterval);
}

function loadLevelContent(level) {
    const gameArea = document.getElementById('game-area');
    const levelTitle = document.getElementById('level-title');
    const messageArea = document.getElementById('romantic-message');

    // Actualizar título del nivel
    const levelTitles = {
        1: 'Nivel 1: Plantando el Amor',
        2: 'Nivel 2: Puzzle de Flores',
        3: 'Nivel 3: Cazador de Flores',
        4: 'Nivel 4: Jardín Perfecto'
    };
    levelTitle.textContent = levelTitles[level];

    // Limpiar área de juego
    gameArea.innerHTML = '';

    // Cargar contenido específico del nivel
    switch(level) {
        case 1:
            loadLevel1();
            break;
        case 2:
            loadLevel2();
            break;
        case 3:
            loadLevel3();
            break;
        case 4:
            loadLevel4();
            break;
    }

    // Mostrar mensaje romántico
    showRomanticMessage(level, 0);
    updateLevelProgress();
}

function loadLevel1() {
    const gameArea = document.getElementById('game-area');
    
    // Crear instrucciones mejoradas
    const instructions = document.createElement('div');
    instructions.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px; color: #636e72;">
            <h3>🌱 Instrucciones</h3>
            <p>Toca la tierra para plantar una semilla</p>
            <p>Luego toca la flor para regarla y hacerla crecer</p>
            <p>¡Planta ${gameState.levelData[1].target} flores para completar el nivel!</p>
            <div style="margin-top: 15px; font-size: 0.9rem; color: #74B9FF;">
                💡 Cada flor representa un día de amor
            </div>
        </div>
    `;
    gameArea.appendChild(instructions);

    // Crear contador de flores mejorado
    const counter = document.createElement('div');
    counter.id = 'flowers-counter';
    counter.style.cssText = `
        text-align: center;
        font-size: 1.2rem;
        font-weight: bold;
        color: #E17055;
        margin: 20px 0;
        background: rgba(255, 234, 167, 0.3);
        padding: 10px;
        border-radius: 10px;
        border: 2px solid rgba(255, 234, 167, 0.5);
    `;
    counter.textContent = `Flores plantadas: ${gameState.levelData[1].flowersPlanted}/${gameState.levelData[1].target}`;
    gameArea.appendChild(counter);

    // Crear indicador de estación
    const seasonIndicator = document.createElement('div');
    seasonIndicator.id = 'season-indicator';
    seasonIndicator.style.cssText = `
        text-align: center;
        font-size: 1.1rem;
        font-weight: bold;
        color: #E17055;
        margin: 10px 0;
        background: rgba(255, 234, 167, 0.4);
        padding: 8px;
        border-radius: 8px;
        border: 2px solid rgba(255, 234, 167, 0.6);
    `;
    
    const seasonNames = {
        spring: '🌸 Primavera',
        summer: '☀️ Verano', 
        autumn: '🍂 Otoño',
        winter: '❄️ Invierno'
    };
    
    // Sistema de estaciones y flores especiales
    const seasons = ['spring', 'summer', 'autumn', 'winter'];
    const currentSeason = seasons[Math.floor(Math.random() * seasons.length)];
    
    seasonIndicator.textContent = `Estación actual: ${seasonNames[currentSeason]}`;
    gameArea.appendChild(seasonIndicator);

    // Crear área de jardín mejorada con efectos de estación
    const gardenArea = document.createElement('div');
    gardenArea.className = `${currentSeason}-garden`;
    gardenArea.style.cssText = `
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 15px;
        max-width: 300px;
        margin: 20px auto;
        padding: 20px;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 15px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        border: 3px solid rgba(255, 234, 167, 0.3);
        position: relative;
        overflow: hidden;
    `;
    
    // Definir tipos de flores por estación
    const flowerTypes = {
        spring: [
            { emoji: '🌸', color: '#FFB6C1', name: 'Cerezo', special: false },
            { emoji: '🌷', color: '#DA70D6', name: 'Tulipán', special: false },
            { emoji: '🌼', color: '#FFFF00', name: 'Margarita', special: false },
            { emoji: '🌿', color: '#32CD32', name: 'Hierba', special: false },
            { emoji: '🌱', color: '#90EE90', name: 'Brote', special: false },
            { emoji: '🦋', color: '#FF69B4', name: 'Mariposa', special: true }
        ],
        summer: [
            { emoji: '🌻', color: '#FFD700', name: 'Girasol', special: false },
            { emoji: '🌺', color: '#FF6347', name: 'Hibisco', special: false },
            { emoji: '🌹', color: '#FF69B4', name: 'Rosa', special: false },
            { emoji: '🌿', color: '#32CD32', name: 'Hierba', special: false },
            { emoji: '🌱', color: '#90EE90', name: 'Brote', special: false },
            { emoji: '☀️', color: '#FFA500', name: 'Sol', special: true }
        ],
        autumn: [
            { emoji: '🍂', color: '#FF8C00', name: 'Hoja', special: false },
            { emoji: '🌾', color: '#DAA520', name: 'Trigo', special: false },
            { emoji: '🌿', color: '#32CD32', name: 'Hierba', special: false },
            { emoji: '🌱', color: '#90EE90', name: 'Brote', special: false },
            { emoji: '🍁', color: '#FF4500', name: 'Arce', special: false },
            { emoji: '🌙', color: '#C0C0C0', name: 'Luna', special: true }
        ],
        winter: [
            { emoji: '❄️', color: '#FFFFFF', name: 'Nieve', special: false },
            { emoji: '🌿', color: '#32CD32', name: 'Hierba', special: false },
            { emoji: '🌱', color: '#90EE90', name: 'Brote', special: false },
            { emoji: '⛄', color: '#FFFFFF', name: 'Muñeco', special: false },
            { emoji: '🎄', color: '#228B22', name: 'Pino', special: false },
            { emoji: '⭐', color: '#FFD700', name: 'Estrella', special: true }
        ]
    };
    
    const currentFlowers = flowerTypes[currentSeason];
    
    // Agregar efectos de clima según la estación
    createWeatherEffects(gardenArea, currentSeason);

    // Crear parches de tierra mejorados
    for (let i = 0; i < 9; i++) {
        const soilPatch = document.createElement('div');
        soilPatch.className = 'soil-patch';
        soilPatch.dataset.index = i;
        soilPatch.dataset.flowerType = JSON.stringify(currentFlowers[i % currentFlowers.length]);
        soilPatch.dataset.state = 'empty'; // empty, seed, sprout, flower
        soilPatch.dataset.season = currentSeason;
        soilPatch.addEventListener('click', handleSoilClick);
        
        // Agregar efecto de brillo al hover
        soilPatch.addEventListener('mouseenter', () => {
            if (soilPatch.dataset.state === 'empty') {
                soilPatch.classList.add('soil-glow');
            }
        });
        
        soilPatch.addEventListener('mouseleave', () => {
            soilPatch.classList.remove('soil-glow');
        });
        
        gardenArea.appendChild(soilPatch);
    }

    gameArea.appendChild(gardenArea);
}

function handleSoilClick(event) {
    const soilPatch = event.target;
    const index = soilPatch.dataset.index;
    const currentState = soilPatch.dataset.state;
    const flowerType = JSON.parse(soilPatch.dataset.flowerType);

    if (currentState === 'empty') {
        // Plantar semilla
        soilPatch.dataset.state = 'seed';
        soilPatch.innerHTML = '<div class="flower-seed seed-planting"></div>';
        
        // Efecto de plantación
        createSeedPlantingEffect(soilPatch);
        
        // Cambiar cursor para indicar que se puede regar
        soilPatch.style.cursor = 'pointer';
        
        // Mostrar mensaje romántico
        const messageIndex = Math.min(gameState.levelData[1].flowersPlanted, romanticMessages[1].length - 1);
        showRomanticMessage(1, messageIndex);
        
    } else if (currentState === 'seed') {
        // Regar semilla para que crezca a brote
        soilPatch.dataset.state = 'sprout';
        soilPatch.innerHTML = '<div class="flower-sprout sprout-growing"></div>';
        
        // Efecto de agua
        createWaterEffect(soilPatch);
        
        // Mostrar mensaje romántico
        const messageIndex = Math.min(gameState.levelData[1].flowersPlanted, romanticMessages[1].length - 1);
        showRomanticMessage(1, messageIndex);
        
    } else if (currentState === 'sprout') {
        // Regar brote para que florezca
        soilPatch.dataset.state = 'flower';
        soilPatch.innerHTML = `<div class="flower-bloom">${flowerType.emoji}</div>`;
        
        // Actualizar contador
        gameState.levelData[1].flowersPlanted++;
        
        // Actualizar estadísticas
        updateStatistics(1, 'flowerPlanted');
        
        // Efecto de agua
        createWaterEffect(soilPatch);
        
        // Crear partículas de flores con efectos especiales
        createFlowerParticles(soilPatch);
        createMagicParticles(soilPatch, 8);
        createFlowerBloomEffect(soilPatch);
        
        // Crear mariposa
        createButterfly(soilPatch);
        
        // Crear pétalos
        createPetals(soilPatch);
        
        // Nuevos efectos espectaculares
        createRippleEffect(soilPatch);
        createSparkleEffect(soilPatch);
        createCrystalShine(soilPatch);
        createFloatUpParticles(soilPatch);
        
        // Efectos especiales para flores especiales
        if (flowerType.special) {
            createSpecialFlowerEffects(soilPatch, flowerType);
        }
        
        // Efecto de respiración en la flor
        setTimeout(() => {
            createBreatheEffect(soilPatch);
        }, 1000);
        
        // Mostrar mensaje romántico
        const messageIndex = Math.min(gameState.levelData[1].flowersPlanted - 1, romanticMessages[1].length - 1);
        showRomanticMessage(1, messageIndex);
        
        // Efecto especial cuando florece
        soilPatch.style.animation = 'bounce 0.6s ease-in-out';
        
        setTimeout(() => {
            soilPatch.style.animation = '';
            // Agregar efecto de respiración permanente a las flores
            soilPatch.classList.add('breathe-effect');
        }, 600);
        
        // Actualizar contador visual
        updateFlowerCounter();
        
        updateLevelProgress();
        checkLevelComplete(1);
    }
}

function handleFlowerClick(event) {
    const soilPatch = event.target.closest('.soil-patch');
    
    // Regar la flor (efecto visual)
    soilPatch.style.transform = 'scale(1.1)';
    soilPatch.style.background = '#32CD32';
    
    setTimeout(() => {
        soilPatch.style.transform = 'scale(1)';
        soilPatch.style.background = '#228B22';
    }, 200);

    gameState.levelData[1].flowersWatered++;
    
    // Crear efecto de gotas de agua
    createWaterDroplets(soilPatch);
}

function loadLevel2() {
    const gameArea = document.getElementById('game-area');
    
    // Resetear variables del juego de memoria
    flippedCards = [];
    matchedPairs = 0;
    gameState.levelData[2].matches = 0;
    gameState.levelData[2].attempts = 0;
    gameState.levelData[2].startTime = Date.now();
    gameState.levelData[2].combo = 0;
    gameState.levelData[2].score = 0;
    
    // Sistema de dificultad progresiva
    const difficultyLevels = [
        { pairs: 4, grid: '2x4', name: 'Fácil', timeBonus: 100 },
        { pairs: 6, grid: '3x4', name: 'Medio', timeBonus: 150 },
        { pairs: 8, grid: '4x4', name: 'Difícil', timeBonus: 200 },
        { pairs: 10, grid: '4x5', name: 'Experto', timeBonus: 300 }
    ];
    
    const currentDifficulty = difficultyLevels[Math.min(matchedPairs, 3)];
    gameState.levelData[2].target = currentDifficulty.pairs * 2;
    
    // Definir tipos de flores con efectos especiales
    const flowerTypes = {
        normal: [
            { emoji: '🌻', name: 'Girasol', color: '#FFD700', points: 10 },
            { emoji: '🌼', name: 'Margarita', color: '#FFFF00', points: 10 },
            { emoji: '🌸', name: 'Cerezo', color: '#FFB6C1', points: 10 },
            { emoji: '🌺', name: 'Hibisco', color: '#FF6347', points: 10 },
            { emoji: '🌷', name: 'Tulipán', color: '#DA70D6', points: 10 },
            { emoji: '🌹', name: 'Rosa', color: '#FF69B4', points: 10 }
        ],
        special: [
            { emoji: '💖', name: 'Corazón', color: '#FF1493', points: 25, effect: 'heart' },
            { emoji: '🦋', name: 'Mariposa', color: '#9370DB', points: 25, effect: 'butterfly' },
            { emoji: '⭐', name: 'Estrella', color: '#FFD700', points: 25, effect: 'star' },
            { emoji: '☀️', name: 'Sol', color: '#FFA500', points: 25, effect: 'sun' },
            { emoji: '🌙', name: 'Luna', color: '#C0C0C0', points: 25, effect: 'moon' },
            { emoji: '✨', name: 'Magia', color: '#FF69B4', points: 25, effect: 'magic' }
        ]
    };
    
    // Seleccionar flores según la dificultad
    const selectedFlowers = [];
    const normalCount = Math.min(currentDifficulty.pairs, 6);
    const specialCount = Math.max(0, currentDifficulty.pairs - 6);
    
    // Agregar flores normales
    for (let i = 0; i < normalCount; i++) {
        selectedFlowers.push(flowerTypes.normal[i % flowerTypes.normal.length]);
    }
    
    // Agregar flores especiales
    for (let i = 0; i < specialCount; i++) {
        selectedFlowers.push(flowerTypes.special[i % flowerTypes.special.length]);
    }
    
    // Duplicar para crear pares y mezclar
    const cards = [...selectedFlowers, ...selectedFlowers].sort(() => Math.random() - 0.5);
    
    // Crear instrucciones mejoradas
    const instructions = document.createElement('div');
    instructions.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px; color: #636e72;">
            <h3>🧩 Nivel 2: Puzzle de Flores Mágico</h3>
            <p>Encuentra las parejas de flores iguales</p>
            <p>¡Encuentra ${currentDifficulty.pairs} parejas para completar el nivel!</p>
            <div style="margin-top: 15px; font-size: 0.9rem; color: #74B9FF;">
                💡 Dificultad: ${currentDifficulty.name} | 💎 Flores especiales dan más puntos
            </div>
            <div style="margin-top: 10px; font-size: 0.8rem; color: #E17055;">
                ⏱️ Tiempo: <span id="timer">00:00</span> | 🎯 Puntos: <span id="score">0</span> | 🔥 Combo: <span id="combo">0</span>
            </div>
        </div>
    `;
    gameArea.appendChild(instructions);

    // Crear contador de parejas mejorado
    const counter = document.createElement('div');
    counter.id = 'pairs-counter';
    counter.style.cssText = `
        text-align: center;
        font-size: 1.2rem;
        font-weight: bold;
        color: #E17055;
        margin: 20px 0;
        background: linear-gradient(135deg, rgba(255, 234, 167, 0.4), rgba(253, 203, 110, 0.4));
        padding: 15px;
        border-radius: 15px;
        border: 2px solid rgba(255, 234, 167, 0.6);
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    `;
    counter.textContent = `Parejas encontradas: ${matchedPairs}/${currentDifficulty.pairs}`;
    gameArea.appendChild(counter);

    // Crear grid de cartas dinámico
    const gridConfig = currentDifficulty.grid.split('x');
    const cardGrid = document.createElement('div');
    cardGrid.id = 'card-grid';
    cardGrid.style.cssText = `
        display: grid;
        grid-template-columns: repeat(${gridConfig[1]}, 1fr);
        gap: 12px;
        max-width: ${gridConfig[1] * 80}px;
        margin: 20px auto;
        padding: 20px;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 234, 167, 0.3));
        border-radius: 20px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        border: 3px solid rgba(255, 234, 167, 0.4);
        position: relative;
        overflow: hidden;
    `;

    // Crear cartas con efectos especiales
    cards.forEach((flower, index) => {
        const card = document.createElement('div');
        card.className = `memory-card ${flower.effect ? 'flower-special' : ''}`;
        card.dataset.flower = flower.emoji;
        card.dataset.index = index;
        card.dataset.points = flower.points;
        card.dataset.effect = flower.effect || 'normal';
        card.dataset.name = flower.name;
        
        // Estilos dinámicos según el tipo de flor
        const cardStyle = `
            width: 70px;
            height: 70px;
            background: linear-gradient(135deg, ${flower.color}20, ${flower.color}40);
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.2rem;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 6px 12px rgba(0,0,0,0.15);
            border: 3px solid ${flower.color}60;
            position: relative;
            overflow: hidden;
        `;
        
        card.style.cssText = cardStyle;
        
        // Crear contenido de la carta
        const cardContent = document.createElement('div');
        cardContent.className = 'card-content';
        cardContent.style.cssText = `
            font-size: 2.2rem;
            transition: opacity 0.3s ease;
        `;
        cardContent.textContent = '?';
        card.appendChild(cardContent);
        
        // Agregar efecto especial según el tipo
        if (flower.effect) {
            card.classList.add(`flower-${flower.effect}`);
        }
        
        // Efectos de hover mejorados
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('flipped') && !card.classList.contains('matched')) {
                card.style.transform = 'scale(1.05) rotateY(5deg)';
                card.style.boxShadow = `0 8px 20px ${flower.color}40`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('flipped') && !card.classList.contains('matched')) {
                card.style.transform = 'scale(1) rotateY(0deg)';
                card.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
            }
        });
        
        card.addEventListener('click', handleCardClick);
        cardGrid.appendChild(card);
    });

    gameArea.appendChild(cardGrid);
    
    // Iniciar temporizador
    startTimer();
    
    // Crear efectos de fondo
    createMemoryGameEffects(cardGrid);
    
    // Mostrar mensaje romántico inicial
    showRomanticMessage(2, 0);
}

let flippedCards = [];
let matchedPairs = 0;

function handleCardClick(event) {
    const card = event.target.closest('.memory-card');
    
    if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
        // Animación 3D de volteo
        card.classList.add('flipped');
        card.style.animation = 'cardFlip3D 0.6s ease-in-out forwards';
        
        // Mostrar la flor después de la animación
        setTimeout(() => {
            const cardContent = card.querySelector('.card-content') || card;
            if (cardContent) {
                cardContent.textContent = card.dataset.flower;
            }
        }, 300);
        
        flippedCards.push(card);
        
        if (flippedCards.length === 2) {
            // Deshabilitar todas las cartas temporalmente
            document.querySelectorAll('.memory-card').forEach(c => {
                c.style.pointerEvents = 'none';
            });
            
            setTimeout(checkForMatch, 800);
        }
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    
    // Incrementar intentos
    gameState.levelData[2].attempts++;
    
    if (card1.dataset.flower === card2.dataset.flower) {
        // Par encontrado
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        
        gameState.levelData[2].matches = matchedPairs;
        
        // Calcular puntos
        const basePoints = parseInt(card1.dataset.points) + parseInt(card2.dataset.points);
        const comboMultiplier = Math.min(gameState.levelData[2].combo + 1, 5);
        const timeBonus = Math.max(0, 100 - Math.floor((Date.now() - gameState.levelData[2].startTime) / 1000));
        const totalPoints = (basePoints * comboMultiplier) + timeBonus;
        
        gameState.levelData[2].score += totalPoints;
        gameState.levelData[2].combo++;
        
        // Actualizar estadísticas
        updateStatistics(2, 'pairMatched');
        
        // Efectos espectaculares según el tipo de flor
        createMatchEffects(card1, card2, totalPoints);
        
        // Actualizar contador con efectos
        updatePairsCounter();
        
        // Mostrar mensaje romántico
        const messageIndex = Math.min(matchedPairs - 1, romanticMessages[2].length - 1);
        showRomanticMessage(2, messageIndex);
        
        updateLevelProgress();
        checkLevelComplete(2);
        
        // Rehabilitar cartas no volteadas
        document.querySelectorAll('.memory-card:not(.flipped):not(.matched)').forEach(c => {
            c.style.pointerEvents = 'auto';
        });
    } else {
        // No es par, resetear combo
        gameState.levelData[2].combo = 0;
        
        // Efecto de error mejorado
        createErrorEffects(card1, card2);
        
        // Rehabilitar cartas no volteadas
        document.querySelectorAll('.memory-card:not(.flipped):not(.matched)').forEach(c => {
            c.style.pointerEvents = 'auto';
        });
    }
    
    flippedCards = [];
}

function loadLevel3() {
    const gameArea = document.getElementById('game-area');
    
    // Resetear datos del nivel
    gameState.levelData[3].flowersCaught = 0;
    gameState.levelData[3].score = 0;
    gameState.levelData[3].combo = 0;
    gameState.levelData[3].startTime = Date.now();
    gameState.levelData[3].powerUps = [];
    gameState.levelData[3].activePowerUps = [];
    
    // Sistema de dificultad progresiva
    const difficultyLevels = [
        { flowers: 20, speed: 1000, name: 'Fácil', multiplier: 1 },
        { flowers: 30, speed: 800, name: 'Medio', multiplier: 1.5 },
        { flowers: 40, speed: 600, name: 'Difícil', multiplier: 2 },
        { flowers: 50, speed: 400, name: 'Experto', multiplier: 3 },
        { flowers: 60, speed: 300, name: 'Maestro', multiplier: 5 }
    ];
    
    const currentDifficulty = difficultyLevels[Math.min(Math.floor(gameState.levelData[3].flowersCaught / 8), 4)];
    gameState.levelData[3].target = currentDifficulty.flowers;
    
    // Definir tipos de flores con efectos especiales
    const flowerTypes = {
        normal: [
            { emoji: '🌻', name: 'Girasol', points: 10, rarity: 'normal', movement: 'flying' },
            { emoji: '🌼', name: 'Margarita', points: 10, rarity: 'normal', movement: 'bouncing' },
            { emoji: '🌸', name: 'Cerezo', points: 10, rarity: 'normal', movement: 'flying' },
            { emoji: '🌺', name: 'Hibisco', points: 10, rarity: 'normal', movement: 'bouncing' },
            { emoji: '🌷', name: 'Tulipán', points: 10, rarity: 'normal', movement: 'flying' },
            { emoji: '🌹', name: 'Rosa', points: 10, rarity: 'normal', movement: 'bouncing' }
        ],
        special: [
            { emoji: '💖', name: 'Corazón', points: 25, rarity: 'special', movement: 'pulsing', effect: 'heart' },
            { emoji: '🦋', name: 'Mariposa', points: 25, rarity: 'special', movement: 'circle', effect: 'butterfly' },
            { emoji: '⭐', name: 'Estrella', points: 25, rarity: 'special', movement: 'glowing', effect: 'star' },
            { emoji: '☀️', name: 'Sol', points: 25, rarity: 'special', movement: 'spiral', effect: 'sun' },
            { emoji: '🌙', name: 'Luna', points: 25, rarity: 'special', movement: 'blink', effect: 'moon' },
            { emoji: '✨', name: 'Magia', points: 25, rarity: 'special', movement: 'zigzag', effect: 'magic' },
            { emoji: '💕', name: 'Corazones', points: 25, rarity: 'special', movement: 'bouncing', effect: 'hearts' },
            { emoji: '🌺', name: 'Hibisco', points: 25, rarity: 'special', movement: 'flying', effect: 'hibiscus' },
            { emoji: '🌻', name: 'Girasol', points: 25, rarity: 'special', movement: 'spiral', effect: 'sunflower' },
            { emoji: '🌷', name: 'Tulipán', points: 25, rarity: 'special', movement: 'bouncing', effect: 'tulip' }
        ],
        rare: [
            { emoji: '🌈', name: 'Arcoíris', points: 50, rarity: 'rare', movement: 'spiral', effect: 'rainbow' },
            { emoji: '💎', name: 'Diamante', points: 50, rarity: 'rare', movement: 'glowing', effect: 'diamond' },
            { emoji: '👑', name: 'Corona', points: 50, rarity: 'rare', movement: 'pulsing', effect: 'crown' },
            { emoji: '🌟', name: 'Estrella Brillante', points: 50, rarity: 'rare', movement: 'circle', effect: 'star' },
            { emoji: '💫', name: 'Cometa', points: 50, rarity: 'rare', movement: 'fast', effect: 'comet' },
            { emoji: '🌠', name: 'Meteoro', points: 50, rarity: 'rare', movement: 'fast', effect: 'meteor' },
            { emoji: '🎨', name: 'Paleta', points: 50, rarity: 'rare', movement: 'spiral', effect: 'palette' },
            { emoji: '🎭', name: 'Máscara', points: 50, rarity: 'rare', movement: 'blink', effect: 'mask' },
            { emoji: '🎪', name: 'Circo', points: 50, rarity: 'rare', movement: 'bouncing', effect: 'circus' }
        ],
        legendary: [
            { emoji: '🎆', name: 'Fuegos Artificiales', points: 100, rarity: 'legendary', movement: 'explosion', effect: 'fireworks' },
            { emoji: '🎇', name: 'Chispa', points: 100, rarity: 'legendary', movement: 'spiral', effect: 'sparkle' },
            { emoji: '💝', name: 'Regalo', points: 100, rarity: 'legendary', movement: 'bouncing', effect: 'gift' },
            { emoji: '🎊', name: 'Confeti', points: 100, rarity: 'legendary', movement: 'explosion', effect: 'confetti' },
            { emoji: '🎉', name: 'Celebración', points: 100, rarity: 'legendary', movement: 'spiral', effect: 'celebration' },
            { emoji: '🏆', name: 'Trofeo', points: 100, rarity: 'legendary', movement: 'glowing', effect: 'trophy' },
            { emoji: '🎁', name: 'Caja Regalo', points: 100, rarity: 'legendary', movement: 'bouncing', effect: 'giftbox' }
        ]
    };
    
    // Crear instrucciones mejoradas
    const instructions = document.createElement('div');
    instructions.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px; color: #636e72;">
            <h3>🎯 Nivel 3: Cazador de Flores Mágico</h3>
            <p>Toca las flores que aparecen en pantalla</p>
            <p>¡Atrapa ${currentDifficulty.flowers} flores para completar el nivel!</p>
            <div style="margin-top: 15px; font-size: 0.9rem; color: #74B9FF;">
                💡 Dificultad: ${currentDifficulty.name} | 💎 Flores especiales dan más puntos
            </div>
            <div style="margin-top: 10px; font-size: 0.8rem; color: #E17055;">
                ⏱️ Tiempo: <span id="flower-timer">00:00</span> | 🎯 Puntos: <span id="flower-score">0</span> | 🔥 Combo: <span id="flower-combo">0</span>
            </div>
        </div>
    `;
    gameArea.appendChild(instructions);

    // Crear contador mejorado
    const counter = document.createElement('div');
    counter.id = 'flower-counter';
    counter.style.cssText = `
        text-align: center;
        font-size: 1.3rem;
        font-weight: bold;
        color: #E17055;
        margin: 20px 0;
        background: linear-gradient(135deg, rgba(255, 234, 167, 0.4), rgba(253, 203, 110, 0.4));
        padding: 15px;
        border-radius: 15px;
        border: 2px solid rgba(255, 234, 167, 0.6);
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    `;
    counter.textContent = `🌻 Flores atrapadas: ${gameState.levelData[3].flowersCaught}/${currentDifficulty.flowers}`;
    gameArea.appendChild(counter);

    // Crear barra de progreso mejorada
    const progressBar = document.createElement('div');
    progressBar.id = 'flower-progress-bar';
    progressBar.style.cssText = `
        width: 100%;
        height: 25px;
        background: rgba(116, 185, 255, 0.3);
        border-radius: 15px;
        margin: 15px 0;
        overflow: hidden;
        box-shadow: inset 0 3px 8px rgba(0,0,0,0.1);
        border: 2px solid rgba(116, 185, 255, 0.5);
    `;
    
    const progressFill = document.createElement('div');
    progressFill.id = 'flower-progress-fill';
    progressFill.style.cssText = `
        height: 100%;
        background: linear-gradient(45deg, #74B9FF, #0984e3, #00b894);
        border-radius: 15px;
        transition: width 0.5s ease;
        width: 0%;
        position: relative;
        overflow: hidden;
    `;
    
    // Agregar efecto de brillo a la barra de progreso
    const progressShine = document.createElement('div');
    progressShine.style.cssText = `
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
        animation: progressShine 2s ease-in-out infinite;
    `;
    progressFill.appendChild(progressShine);
    progressBar.appendChild(progressFill);
    gameArea.appendChild(progressBar);

    // Crear área de juego con fondo especial
    const playArea = document.createElement('div');
    playArea.id = 'flower-hunt-area';
    playArea.className = 'flower-hunt-bg';
    playArea.style.cssText = `
        position: relative;
        width: 100%;
        height: 400px;
        border-radius: 20px;
        overflow: hidden;
        margin-top: 20px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        border: 3px solid rgba(50, 205, 50, 0.6);
    `;
    gameArea.appendChild(playArea);
    
    // Crear indicadores de combo y power-ups
    createGameIndicators(playArea);
    
    // Crear partículas de fondo
    createFlowerHuntBackground(playArea);

    // Mostrar mensaje romántico inicial
    showRomanticMessage(3, 0);

    // Iniciar temporizador
    startFlowerTimer();

    // Iniciar generación de flores después de un breve delay
    setTimeout(() => {
        startFlowerGeneration();
    }, 1000);
}

function startFlowerGeneration() {
    const playArea = document.getElementById('flower-hunt-area');
    const flowers = ['🌻', '🌼', '🌸', '🌺', '🌷', '🌹', '🌿', '🍀'];
    let flowerCount = 0;
    let gameSpeed = 2000; // Velocidad inicial
    
    const generateFlower = () => {
        if (gameState.levelData[3].flowersCaught >= gameState.levelData[3].target) {
            return; // Nivel completado
        }
        
        const flower = document.createElement('div');
        flower.className = 'floating-flower';
        flower.dataset.flowerType = flowers[Math.floor(Math.random() * flowers.length)];
        flower.innerHTML = flower.dataset.flowerType;
        
        // Posición aleatoria dentro del área de juego
        const maxX = playArea.offsetWidth - 60;
        const maxY = playArea.offsetHeight - 60;
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;
        
        // Tamaño aleatorio
        const sizes = ['1.5rem', '2rem', '2.5rem', '3rem'];
        const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
        
        // Tiempo de vida aleatorio (1.5 a 4 segundos)
        const lifeTime = 1500 + Math.random() * 2500;
        
        flower.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            font-size: ${randomSize};
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10;
            animation: flowerAppear 0.5s ease-out, float 2s ease-in-out infinite;
            filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
        `;
        
        // Efecto de pulso
        flower.style.animation += ', pulse 1.5s ease-in-out infinite';
        
        flower.addEventListener('click', handleFlowerCatch);
        flower.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.filter = 'drop-shadow(0 6px 12px rgba(0,0,0,0.4))';
        });
        flower.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))';
        });
        
        playArea.appendChild(flower);
        flowerCount++;
        
        // Efecto de aparición
        setTimeout(() => {
            if (flower.parentNode) {
                flower.style.animation = 'flowerDisappear 0.3s ease-in forwards';
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 300);
            }
        }, lifeTime);
    };
    
    // Generar flores con velocidad variable
    const interval = setInterval(() => {
        if (gameState.levelData[3].flowersCaught >= gameState.levelData[3].target) {
            clearInterval(interval);
            return;
        }
        
        generateFlower();
        
        // Aumentar velocidad gradualmente
        if (flowerCount % 5 === 0 && gameSpeed > 800) {
            gameSpeed -= 100;
        }
    }, gameSpeed);
    
    // Limpiar intervalo cuando se complete el nivel
    const checkComplete = setInterval(() => {
        if (gameState.levelData[3].flowersCaught >= gameState.levelData[3].target) {
            clearInterval(interval);
            clearInterval(checkComplete);
        }
    }, 100);
}

function handleFlowerCatch(event) {
    const flower = event.target;
    const flowerType = flower.dataset.flowerType;
    
    // Efecto de captura espectacular
    flower.style.animation = 'flowerCaught 0.6s ease-out forwards';
    flower.style.pointerEvents = 'none';
    
    setTimeout(() => {
        flower.remove();
    }, 600);
    
    gameState.levelData[3].flowersCaught++;
    
    // Actualizar estadísticas
    updateStatistics(3, 'flowerCaught');
    
    // Actualizar contador con efecto
    const counter = document.getElementById('flower-counter');
    counter.textContent = `🌻 Flores atrapadas: ${gameState.levelData[3].flowersCaught}/${gameState.levelData[3].target}`;
    counter.style.animation = 'counterUpdate 0.5s ease-out';
    setTimeout(() => {
        counter.style.animation = '';
    }, 500);
    
    // Actualizar barra de progreso
    const progressFill = document.getElementById('flower-progress-fill');
    const progressPercentage = (gameState.levelData[3].flowersCaught / gameState.levelData[3].target) * 100;
    progressFill.style.width = `${progressPercentage}%`;
    
    // Efecto de partículas mejorado
    createFlowerCatchEffect(flower, flowerType);
    createMagicParticles(flower, 10);
    createLovePulseEffect(flower);
    
    // Mostrar mensaje romántico
    const messageIndex = Math.min(gameState.levelData[3].flowersCaught - 1, romanticMessages[3].length - 1);
    showRomanticMessage(3, messageIndex);
    
    // Efecto de sonido visual (cambiar color del contador)
    counter.style.background = 'linear-gradient(45deg, #00b894, #00a085)';
    counter.style.color = 'white';
    
    setTimeout(() => {
        counter.style.background = 'rgba(255, 234, 167, 0.3)';
        counter.style.color = '#E17055';
    }, 1000);
    
    updateLevelProgress();
    checkLevelComplete(3);
}

function loadLevel4() {
    const gameArea = document.getElementById('game-area');
    
    // Resetear datos del nivel
    gameState.levelData[4].decorationsPlaced = 0;
    gameState.levelData[4].score = 0;
    gameState.levelData[4].combo = 0;
    gameState.levelData[4].startTime = Date.now();
    gameState.levelData[4].specialDecorations = 0;
    gameState.levelData[4].themes = [];
    gameState.levelData[4].combinations = 0;
    gameState.levelData[4].perfectPlacements = 0;
    gameState.levelData[4].streak = 0;
    gameState.levelData[4].lastPlacementTime = 0;
    
    // Sistema de dificultad progresiva MEJORADO
    const difficultyLevels = [
        { decorations: 12, gridSize: 4, name: 'Fácil', multiplier: 1, themes: ['flores', 'naturaleza'] },
        { decorations: 18, gridSize: 5, name: 'Medio', multiplier: 1.5, themes: ['flores', 'naturaleza', 'animales'] },
        { decorations: 25, gridSize: 6, name: 'Difícil', multiplier: 2, themes: ['flores', 'naturaleza', 'animales', 'mágico'] },
        { decorations: 35, gridSize: 7, name: 'Experto', multiplier: 3, themes: ['flores', 'naturaleza', 'animales', 'mágico', 'romántico'] },
        { decorations: 50, gridSize: 8, name: 'Maestro', multiplier: 5, themes: ['flores', 'naturaleza', 'animales', 'mágico', 'romántico', 'especial'] }
    ];
    
    const currentDifficulty = difficultyLevels[Math.min(Math.floor(gameState.levelData[4].decorationsPlaced / 8), 4)];
    gameState.levelData[4].target = currentDifficulty.decorations;
    gameState.levelData[4].gridSize = currentDifficulty.gridSize;
    gameState.levelData[4].themes = currentDifficulty.themes;
    
    // Definir tipos de decoraciones por categorías
    const decorationTypes = {
        flores: [
            { emoji: '🌻', name: 'Girasol', points: 10, rarity: 'normal', category: 'flores', effect: 'sunflower' },
            { emoji: '🌼', name: 'Margarita', points: 10, rarity: 'normal', category: 'flores', effect: 'daisy' },
            { emoji: '🌸', name: 'Cerezo', points: 10, rarity: 'normal', category: 'flores', effect: 'cherry' },
            { emoji: '🌺', name: 'Hibisco', points: 10, rarity: 'normal', category: 'flores', effect: 'hibiscus' },
            { emoji: '🌷', name: 'Tulipán', points: 10, rarity: 'normal', category: 'flores', effect: 'tulip' },
            { emoji: '🌹', name: 'Rosa', points: 10, rarity: 'normal', category: 'flores', effect: 'rose' },
            { emoji: '💐', name: 'Ramo', points: 15, rarity: 'special', category: 'flores', effect: 'bouquet' },
            { emoji: '🌾', name: 'Trigo', points: 15, rarity: 'special', category: 'flores', effect: 'wheat' }
        ],
        naturaleza: [
            { emoji: '🌳', name: 'Árbol', points: 20, rarity: 'special', category: 'naturaleza', effect: 'tree' },
            { emoji: '🌿', name: 'Hoja', points: 10, rarity: 'normal', category: 'naturaleza', effect: 'leaf' },
            { emoji: '🍀', name: 'Trébol', points: 25, rarity: 'rare', category: 'naturaleza', effect: 'clover' },
            { emoji: '🌱', name: 'Brote', points: 10, rarity: 'normal', category: 'naturaleza', effect: 'sprout' },
            { emoji: '🌲', name: 'Pino', points: 20, rarity: 'special', category: 'naturaleza', effect: 'pine' },
            { emoji: '🌴', name: 'Palmera', points: 20, rarity: 'special', category: 'naturaleza', effect: 'palm' },
            { emoji: '🌵', name: 'Cactus', points: 15, rarity: 'special', category: 'naturaleza', effect: 'cactus' },
            { emoji: '🌰', name: 'Castaña', points: 15, rarity: 'special', category: 'naturaleza', effect: 'chestnut' }
        ],
        animales: [
            { emoji: '🦋', name: 'Mariposa', points: 25, rarity: 'rare', category: 'animales', effect: 'butterfly' },
            { emoji: '🐝', name: 'Abeja', points: 20, rarity: 'special', category: 'animales', effect: 'bee' },
            { emoji: '🐛', name: 'Oruga', points: 15, rarity: 'special', category: 'animales', effect: 'caterpillar' },
            { emoji: '🐞', name: 'Mariquita', points: 20, rarity: 'special', category: 'animales', effect: 'ladybug' },
            { emoji: '🐜', name: 'Hormiga', points: 15, rarity: 'special', category: 'animales', effect: 'ant' },
            { emoji: '🕷️', name: 'Araña', points: 20, rarity: 'special', category: 'animales', effect: 'spider' },
            { emoji: '🐸', name: 'Rana', points: 25, rarity: 'rare', category: 'animales', effect: 'frog' },
            { emoji: '🐌', name: 'Caracol', points: 15, rarity: 'special', category: 'animales', effect: 'snail' }
        ],
        mágico: [
            { emoji: '🌈', name: 'Arcoíris', points: 50, rarity: 'legendary', category: 'mágico', effect: 'rainbow' },
            { emoji: '✨', name: 'Estrella', points: 30, rarity: 'rare', category: 'mágico', effect: 'star' },
            { emoji: '💫', name: 'Cometa', points: 40, rarity: 'rare', category: 'mágico', effect: 'comet' },
            { emoji: '🌟', name: 'Estrella Brillante', points: 35, rarity: 'rare', category: 'mágico', effect: 'brightstar' },
            { emoji: '🌙', name: 'Luna', points: 30, rarity: 'rare', category: 'mágico', effect: 'moon' },
            { emoji: '☀️', name: 'Sol', points: 30, rarity: 'rare', category: 'mágico', effect: 'sun' },
            { emoji: '💎', name: 'Diamante', points: 45, rarity: 'legendary', category: 'mágico', effect: 'diamond' },
            { emoji: '🔮', name: 'Bola de Cristal', points: 50, rarity: 'legendary', category: 'mágico', effect: 'crystal' }
        ],
        romántico: [
            { emoji: '💖', name: 'Corazón', points: 40, rarity: 'rare', category: 'romántico', effect: 'heart' },
            { emoji: '💕', name: 'Corazones', points: 35, rarity: 'rare', category: 'romántico', effect: 'hearts' },
            { emoji: '💝', name: 'Regalo', points: 45, rarity: 'legendary', category: 'romántico', effect: 'gift' },
            { emoji: '💐', name: 'Ramo de Flores', points: 30, rarity: 'rare', category: 'romántico', effect: 'flowerbouquet' },
            { emoji: '🌹', name: 'Rosa Roja', points: 25, rarity: 'special', category: 'romántico', effect: 'redrose' },
            { emoji: '💍', name: 'Anillo', points: 50, rarity: 'legendary', category: 'romántico', effect: 'ring' },
            { emoji: '💌', name: 'Carta de Amor', points: 35, rarity: 'rare', category: 'romántico', effect: 'loveletter' },
            { emoji: '🕊️', name: 'Paloma', points: 30, rarity: 'rare', category: 'romántico', effect: 'dove' }
        ],
        especial: [
            { emoji: '🏡', name: 'Casa', points: 100, rarity: 'legendary', category: 'especial', effect: 'house' },
            { emoji: '🎆', name: 'Fuegos Artificiales', points: 80, rarity: 'legendary', category: 'especial', effect: 'fireworks' },
            { emoji: '🎊', name: 'Confeti', points: 60, rarity: 'rare', category: 'especial', effect: 'confetti' },
            { emoji: '🎉', name: 'Celebración', points: 70, rarity: 'rare', category: 'especial', effect: 'celebration' },
            { emoji: '🏆', name: 'Trofeo', points: 90, rarity: 'legendary', category: 'especial', effect: 'trophy' },
            { emoji: '🎁', name: 'Caja Regalo', points: 75, rarity: 'rare', category: 'especial', effect: 'giftbox' },
            { emoji: '👑', name: 'Corona', points: 85, rarity: 'legendary', category: 'especial', effect: 'crown' },
            { emoji: '🎨', name: 'Paleta', points: 65, rarity: 'rare', category: 'especial', effect: 'palette' }
        ]
    };
    
    const instructions = document.createElement('div');
    instructions.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px; color: #636e72;">
            <h3>🏡 Nivel 4: Diseñador de Jardines Mágico</h3>
            <p>Decora tu jardín perfecto tocando los espacios vacíos</p>
            <p>¡Coloca ${currentDifficulty.decorations} decoraciones para completar el nivel!</p>
            <div style="margin-top: 15px; font-size: 0.9rem; color: #74B9FF;">
                💡 Dificultad: ${currentDifficulty.name} | 🎨 Temas: ${currentDifficulty.themes.join(', ')}
            </div>
            <div style="margin-top: 10px; font-size: 0.8rem; color: #E17055;">
                ⏱️ Tiempo: <span id="decoration-timer">00:00</span> | 🎯 Puntos: <span id="decoration-score">0</span> | 🔥 Combo: <span id="decoration-combo">0</span>
            </div>
        </div>
    `;
    gameArea.appendChild(instructions);

    // Crear contador de decoraciones mejorado
    const counter = document.createElement('div');
    counter.id = 'decoration-counter';
    counter.style.cssText = `
        text-align: center;
        font-size: 1.3rem;
        font-weight: bold;
        color: #E17055;
        margin: 20px 0;
        background: linear-gradient(135deg, rgba(255, 234, 167, 0.4), rgba(253, 203, 110, 0.4));
        padding: 15px;
        border-radius: 15px;
        border: 2px solid rgba(255, 234, 167, 0.6);
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    `;
    counter.textContent = `🏡 Decoraciones colocadas: ${gameState.levelData[4].decorationsPlaced}/${currentDifficulty.decorations}`;
    gameArea.appendChild(counter);
    
    // Crear indicadores de combo y puntuación
    const indicators = document.createElement('div');
    indicators.style.cssText = `
        display: flex;
        justify-content: space-around;
        margin: 15px 0;
        flex-wrap: wrap;
        gap: 10px;
    `;
    
    const scoreIndicator = document.createElement('div');
    scoreIndicator.id = 'decoration-score-display';
    scoreIndicator.style.cssText = `
        background: linear-gradient(45deg, #74B9FF, #0984e3);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
    `;
    scoreIndicator.textContent = `🎯 Puntos: 0`;
    indicators.appendChild(scoreIndicator);
    
    const comboIndicator = document.createElement('div');
    comboIndicator.id = 'decoration-combo-display';
    comboIndicator.style.cssText = `
        background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
    `;
    comboIndicator.textContent = `🔥 Combo: 0`;
    indicators.appendChild(comboIndicator);
    
    const specialIndicator = document.createElement('div');
    specialIndicator.id = 'decoration-special-display';
    specialIndicator.style.cssText = `
        background: linear-gradient(45deg, #8A2BE2, #FF69B4);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
    `;
    specialIndicator.textContent = `✨ Especiales: 0`;
    indicators.appendChild(specialIndicator);
    
    const streakIndicator = document.createElement('div');
    streakIndicator.id = 'decoration-streak-display';
    streakIndicator.style.cssText = `
        background: linear-gradient(45deg, #FF6B6B, #FF8E53);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
    `;
    streakIndicator.textContent = `🔥 Racha: 0`;
    indicators.appendChild(streakIndicator);
    
    const combinationsIndicator = document.createElement('div');
    combinationsIndicator.id = 'decoration-combinations-display';
    combinationsIndicator.style.cssText = `
        background: linear-gradient(45deg, #4ECDC4, #44A08D);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
    `;
    combinationsIndicator.textContent = `💫 Combinaciones: 0`;
    indicators.appendChild(combinationsIndicator);
    
    gameArea.appendChild(indicators);

    // Crear barra de progreso mejorada
    const progressBar = document.createElement('div');
    progressBar.id = 'decoration-progress-bar';
    progressBar.style.cssText = `
        width: 100%;
        height: 25px;
        background: rgba(116, 185, 255, 0.3);
        border-radius: 15px;
        margin: 15px 0;
        overflow: hidden;
        box-shadow: inset 0 3px 8px rgba(0,0,0,0.1);
        border: 2px solid rgba(116, 185, 255, 0.5);
    `;
    
    const progressFill = document.createElement('div');
    progressFill.id = 'decoration-progress-fill';
    progressFill.style.cssText = `
        height: 100%;
        background: linear-gradient(45deg, #74B9FF, #0984e3, #00b894);
        border-radius: 15px;
        transition: width 0.5s ease;
        width: 0%;
        position: relative;
        overflow: hidden;
    `;
    
    // Agregar efecto de brillo a la barra de progreso
    const progressShine = document.createElement('div');
    progressShine.style.cssText = `
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
        animation: progressShine 2s ease-in-out infinite;
    `;
    progressFill.appendChild(progressShine);
    progressBar.appendChild(progressFill);
    gameArea.appendChild(progressBar);

    // Crear área del jardín con fondo más elaborado
    const gardenContainer = document.createElement('div');
    gardenContainer.style.cssText = `
        position: relative;
        width: 100%;
        max-width: 500px;
        margin: 20px auto;
        background: linear-gradient(135deg, #87CEEB 0%, #98FB98 25%, #90EE90 50%, #F0E68C 75%, #FFB6C1 100%);
        border-radius: 25px;
        padding: 25px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        border: 4px solid #32CD32;
        overflow: hidden;
    `;

    // Agregar elementos de fondo decorativos
    const backgroundElements = document.createElement('div');
    backgroundElements.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    // Crear nubes de fondo
    for (let i = 0; i < 3; i++) {
        const cloud = document.createElement('div');
        cloud.innerHTML = '☁️';
        cloud.style.cssText = `
            position: absolute;
            top: ${10 + i * 15}px;
            left: ${20 + i * 80}px;
            font-size: 1.5rem;
            opacity: 0.6;
            animation: float 4s ease-in-out infinite;
            animation-delay: ${i * 1}s;
        `;
        backgroundElements.appendChild(cloud);
    }
    
    // Crear sol
    const sun = document.createElement('div');
    sun.innerHTML = '☀️';
    sun.style.cssText = `
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 2rem;
        animation: rotate 10s linear infinite;
    `;
    backgroundElements.appendChild(sun);
    
    gardenContainer.appendChild(backgroundElements);

    // Crear grid de decoraciones dinámico
    const garden = document.createElement('div');
    garden.style.cssText = `
        display: grid;
        grid-template-columns: repeat(${currentDifficulty.gridSize}, 1fr);
        gap: 10px;
        position: relative;
        z-index: 2;
        justify-items: center;
    `;

    const totalSpots = currentDifficulty.gridSize * currentDifficulty.gridSize;
    for (let i = 0; i < totalSpots; i++) {
        const spot = document.createElement('div');
        spot.className = 'decoration-spot';
        spot.dataset.index = i;
        const spotSize = Math.max(60, Math.min(80, 400 / currentDifficulty.gridSize - 10));
        spot.style.cssText = `
            width: ${spotSize}px;
            height: ${spotSize}px;
            background: rgba(255,255,255,0.4);
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.4s ease;
            font-size: ${Math.max(1.5, spotSize / 35)}rem;
            border: 3px dashed rgba(0,0,0,0.3);
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            position: relative;
            overflow: hidden;
        `;
        
        // Agregar efecto de brillo
        spot.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255,255,255,0.6)';
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 6px 15px rgba(0,0,0,0.2)';
        });
        
        spot.addEventListener('mouseleave', function() {
            if (!this.dataset.decorated) {
                this.style.background = 'rgba(255,255,255,0.4)';
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            }
        });
        
        spot.addEventListener('click', handleDecorationClick);
        garden.appendChild(spot);
    }

    gardenContainer.appendChild(garden);
    gameArea.appendChild(gardenContainer);
    
    // Crear partículas de fondo
    createGardenBackgroundEffects(gardenContainer);
    
    // Iniciar temporizador
    startDecorationTimer();
    
    // Mostrar mensaje romántico inicial
    showRomanticMessage(4, 0);
}

function handleDecorationClick(event) {
    const spot = event.target.closest('.decoration-spot');
    
    if (!spot.dataset.decorated) {
        // Seleccionar decoración basada en los temas disponibles
        const availableThemes = gameState.levelData[4].themes;
        const decorationTypes = {
            flores: [
                { emoji: '🌻', name: 'Girasol', points: 10, rarity: 'normal', category: 'flores', effect: 'sunflower' },
                { emoji: '🌼', name: 'Margarita', points: 10, rarity: 'normal', category: 'flores', effect: 'daisy' },
                { emoji: '🌸', name: 'Cerezo', points: 10, rarity: 'normal', category: 'flores', effect: 'cherry' },
                { emoji: '🌺', name: 'Hibisco', points: 10, rarity: 'normal', category: 'flores', effect: 'hibiscus' },
                { emoji: '🌷', name: 'Tulipán', points: 10, rarity: 'normal', category: 'flores', effect: 'tulip' },
                { emoji: '🌹', name: 'Rosa', points: 10, rarity: 'normal', category: 'flores', effect: 'rose' },
                { emoji: '💐', name: 'Ramo', points: 15, rarity: 'special', category: 'flores', effect: 'bouquet' },
                { emoji: '🌾', name: 'Trigo', points: 15, rarity: 'special', category: 'flores', effect: 'wheat' }
            ],
            naturaleza: [
                { emoji: '🌳', name: 'Árbol', points: 20, rarity: 'special', category: 'naturaleza', effect: 'tree' },
                { emoji: '🌿', name: 'Hoja', points: 10, rarity: 'normal', category: 'naturaleza', effect: 'leaf' },
                { emoji: '🍀', name: 'Trébol', points: 25, rarity: 'rare', category: 'naturaleza', effect: 'clover' },
                { emoji: '🌱', name: 'Brote', points: 10, rarity: 'normal', category: 'naturaleza', effect: 'sprout' },
                { emoji: '🌲', name: 'Pino', points: 20, rarity: 'special', category: 'naturaleza', effect: 'pine' },
                { emoji: '🌴', name: 'Palmera', points: 20, rarity: 'special', category: 'naturaleza', effect: 'palm' },
                { emoji: '🌵', name: 'Cactus', points: 15, rarity: 'special', category: 'naturaleza', effect: 'cactus' },
                { emoji: '🌰', name: 'Castaña', points: 15, rarity: 'special', category: 'naturaleza', effect: 'chestnut' }
            ],
            animales: [
                { emoji: '🦋', name: 'Mariposa', points: 25, rarity: 'rare', category: 'animales', effect: 'butterfly' },
                { emoji: '🐝', name: 'Abeja', points: 20, rarity: 'special', category: 'animales', effect: 'bee' },
                { emoji: '🐛', name: 'Oruga', points: 15, rarity: 'special', category: 'animales', effect: 'caterpillar' },
                { emoji: '🐞', name: 'Mariquita', points: 20, rarity: 'special', category: 'animales', effect: 'ladybug' },
                { emoji: '🐜', name: 'Hormiga', points: 15, rarity: 'special', category: 'animales', effect: 'ant' },
                { emoji: '🕷️', name: 'Araña', points: 20, rarity: 'special', category: 'animales', effect: 'spider' },
                { emoji: '🐸', name: 'Rana', points: 25, rarity: 'rare', category: 'animales', effect: 'frog' },
                { emoji: '🐌', name: 'Caracol', points: 15, rarity: 'special', category: 'animales', effect: 'snail' }
            ],
            mágico: [
                { emoji: '🌈', name: 'Arcoíris', points: 50, rarity: 'legendary', category: 'mágico', effect: 'rainbow' },
                { emoji: '✨', name: 'Estrella', points: 30, rarity: 'rare', category: 'mágico', effect: 'star' },
                { emoji: '💫', name: 'Cometa', points: 40, rarity: 'rare', category: 'mágico', effect: 'comet' },
                { emoji: '🌟', name: 'Estrella Brillante', points: 35, rarity: 'rare', category: 'mágico', effect: 'brightstar' },
                { emoji: '🌙', name: 'Luna', points: 30, rarity: 'rare', category: 'mágico', effect: 'moon' },
                { emoji: '☀️', name: 'Sol', points: 30, rarity: 'rare', category: 'mágico', effect: 'sun' },
                { emoji: '💎', name: 'Diamante', points: 45, rarity: 'legendary', category: 'mágico', effect: 'diamond' },
                { emoji: '🔮', name: 'Bola de Cristal', points: 50, rarity: 'legendary', category: 'mágico', effect: 'crystal' }
            ],
            romántico: [
                { emoji: '💖', name: 'Corazón', points: 40, rarity: 'rare', category: 'romántico', effect: 'heart' },
                { emoji: '💕', name: 'Corazones', points: 35, rarity: 'rare', category: 'romántico', effect: 'hearts' },
                { emoji: '💝', name: 'Regalo', points: 45, rarity: 'legendary', category: 'romántico', effect: 'gift' },
                { emoji: '💐', name: 'Ramo de Flores', points: 30, rarity: 'rare', category: 'romántico', effect: 'flowerbouquet' },
                { emoji: '🌹', name: 'Rosa Roja', points: 25, rarity: 'special', category: 'romántico', effect: 'redrose' },
                { emoji: '💍', name: 'Anillo', points: 50, rarity: 'legendary', category: 'romántico', effect: 'ring' },
                { emoji: '💌', name: 'Carta de Amor', points: 35, rarity: 'rare', category: 'romántico', effect: 'loveletter' },
                { emoji: '🕊️', name: 'Paloma', points: 30, rarity: 'rare', category: 'romántico', effect: 'dove' }
            ],
            especial: [
                { emoji: '🏡', name: 'Casa', points: 100, rarity: 'legendary', category: 'especial', effect: 'house' },
                { emoji: '🎆', name: 'Fuegos Artificiales', points: 80, rarity: 'legendary', category: 'especial', effect: 'fireworks' },
                { emoji: '🎊', name: 'Confeti', points: 60, rarity: 'rare', category: 'especial', effect: 'confetti' },
                { emoji: '🎉', name: 'Celebración', points: 70, rarity: 'rare', category: 'especial', effect: 'celebration' },
                { emoji: '🏆', name: 'Trofeo', points: 90, rarity: 'legendary', category: 'especial', effect: 'trophy' },
                { emoji: '🎁', name: 'Caja Regalo', points: 75, rarity: 'rare', category: 'especial', effect: 'giftbox' },
                { emoji: '👑', name: 'Corona', points: 85, rarity: 'legendary', category: 'especial', effect: 'crown' },
                { emoji: '🎨', name: 'Paleta', points: 65, rarity: 'rare', category: 'especial', effect: 'palette' }
            ]
        };
        
        // Obtener todas las decoraciones disponibles
        let availableDecorations = [];
        availableThemes.forEach(theme => {
            if (decorationTypes[theme]) {
                availableDecorations = availableDecorations.concat(decorationTypes[theme]);
            }
        });
        
        // Seleccionar decoración basada en probabilidad
        let selectedDecoration;
        const random = Math.random();
        
        if (random < 0.5) {
            // 50% de decoraciones normales
            selectedDecoration = availableDecorations.filter(d => d.rarity === 'normal')[Math.floor(Math.random() * availableDecorations.filter(d => d.rarity === 'normal').length)];
        } else if (random < 0.75) {
            // 25% de decoraciones especiales
            selectedDecoration = availableDecorations.filter(d => d.rarity === 'special')[Math.floor(Math.random() * availableDecorations.filter(d => d.rarity === 'special').length)];
        } else if (random < 0.9) {
            // 15% de decoraciones raras
            selectedDecoration = availableDecorations.filter(d => d.rarity === 'rare')[Math.floor(Math.random() * availableDecorations.filter(d => d.rarity === 'rare').length)];
        } else {
            // 10% de decoraciones legendarias
            selectedDecoration = availableDecorations.filter(d => d.rarity === 'legendary')[Math.floor(Math.random() * availableDecorations.filter(d => d.rarity === 'legendary').length)];
        }
        
        if (!selectedDecoration) {
            selectedDecoration = availableDecorations[Math.floor(Math.random() * availableDecorations.length)];
        }
        
        // Efecto de colocación espectacular
        spot.style.animation = 'decorationPlace 0.8s ease-out forwards';
        spot.style.pointerEvents = 'none';
        
        setTimeout(() => {
            spot.innerHTML = selectedDecoration.emoji;
            spot.dataset.decorated = true;
            spot.dataset.decorationType = selectedDecoration.emoji;
            spot.dataset.decorationData = JSON.stringify(selectedDecoration);
            
            // Aplicar estilos especiales basados en la categoría
            applyDecorationStyles(spot, selectedDecoration);
            
            spot.style.transform = 'scale(1)';
            spot.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            spot.style.pointerEvents = 'auto';
        }, 400);
        
        gameState.levelData[4].decorationsPlaced++;
        
        // Calcular tiempo entre colocaciones para racha
        const currentTime = Date.now();
        const timeSinceLastPlacement = currentTime - gameState.levelData[4].lastPlacementTime;
        
        // Si se coloca en menos de 3 segundos, mantener racha
        if (timeSinceLastPlacement < 3000) {
            gameState.levelData[4].streak++;
        } else {
            gameState.levelData[4].streak = 1;
        }
        gameState.levelData[4].lastPlacementTime = currentTime;
        
        // Calcular puntuación con racha
        const basePoints = selectedDecoration.points;
        const comboMultiplier = 1 + (gameState.levelData[4].combo * 0.1);
        const streakMultiplier = 1 + (gameState.levelData[4].streak * 0.05);
        const totalPoints = Math.floor(basePoints * comboMultiplier * streakMultiplier);
        
        gameState.levelData[4].score += totalPoints;
        gameState.levelData[4].combo++;
        
        // Contar decoraciones especiales
        if (selectedDecoration.rarity !== 'normal') {
            gameState.levelData[4].specialDecorations++;
        }
        
        // Verificar combinaciones especiales
        checkDecorationCombinations(spot, selectedDecoration);
        
        // Actualizar estadísticas
        updateStatistics(4, 'decorationPlaced');
        
        // Actualizar contador con efecto
        const counter = document.getElementById('decoration-counter');
        counter.textContent = `🏡 Decoraciones colocadas: ${gameState.levelData[4].decorationsPlaced}/${gameState.levelData[4].target}`;
        counter.style.animation = 'counterUpdate 0.5s ease-out';
        setTimeout(() => {
            counter.style.animation = '';
        }, 500);
        
        // Actualizar indicadores
        updateDecorationIndicators();
        
        // Mostrar popup de puntuación
        showDecorationScorePopup(spot, totalPoints, selectedDecoration);
        
        // Actualizar barra de progreso
        const progressFill = document.getElementById('decoration-progress-fill');
        const progressPercentage = (gameState.levelData[4].decorationsPlaced / gameState.levelData[4].target) * 100;
        progressFill.style.width = `${progressPercentage}%`;
        
        // Efecto de celebración mejorado
        createDecorationCelebrationEffect(spot, selectedDecoration);
        createMagicParticles(spot, 12);
        createGlowEffect(spot);
        
        // Efecto especial según el tipo de decoración
        applyDecorationEffect(spot, selectedDecoration);
        
        // Mostrar mensaje romántico
        const messageIndex = Math.min(gameState.levelData[4].decorationsPlaced - 1, romanticMessages[4].length - 1);
        showRomanticMessage(4, messageIndex);
        
        // Efecto de sonido visual (cambiar color del contador)
        counter.style.background = 'linear-gradient(45deg, #00b894, #00a085)';
        counter.style.color = 'white';
        
        setTimeout(() => {
            counter.style.background = 'rgba(255, 234, 167, 0.3)';
            counter.style.color = '#E17055';
        }, 1000);
        
    updateLevelProgress();
    checkLevelComplete(4);
}

// ===== FUNCIONES AUXILIARES PARA NIVEL 4 =====

// Función para aplicar estilos a las decoraciones
function applyDecorationStyles(spot, decoration) {
    const category = decoration.category;
    
    switch(category) {
        case 'flores':
            spot.style.background = 'linear-gradient(45deg, #FFB6C1, #FFC0CB)';
            spot.style.border = '3px solid #FF69B4';
            break;
        case 'naturaleza':
            spot.style.background = 'linear-gradient(45deg, #90EE90, #98FB98)';
            spot.style.border = '3px solid #32CD32';
            break;
        case 'animales':
            spot.style.background = 'linear-gradient(45deg, #87CEEB, #ADD8E6)';
            spot.style.border = '3px solid #4169E1';
            break;
        case 'mágico':
            spot.style.background = 'linear-gradient(45deg, #DDA0DD, #EE82EE)';
            spot.style.border = '3px solid #8A2BE2';
            break;
        case 'romántico':
            spot.style.background = 'linear-gradient(45deg, #FF69B4, #FFB6C1)';
            spot.style.border = '3px solid #FF1493';
            break;
        case 'especial':
            spot.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
            spot.style.border = '3px solid #FF8C00';
            break;
        default:
            spot.style.background = 'linear-gradient(45deg, #87CEEB, #ADD8E6)';
            spot.style.border = '3px solid #4169E1';
    }
}

// Función para aplicar efectos especiales a las decoraciones
function applyDecorationEffect(spot, decoration) {
    const effect = decoration.effect;
    
    switch(effect) {
        case 'house':
            createHeartBeatEffect(spot);
            break;
        case 'sunflower':
        case 'daisy':
        case 'cherry':
        case 'hibiscus':
        case 'tulip':
        case 'rose':
        case 'bouquet':
        case 'wheat':
            createFlowerBloomEffect(spot);
            break;
        case 'tree':
        case 'leaf':
        case 'clover':
        case 'sprout':
        case 'pine':
        case 'palm':
        case 'cactus':
        case 'chestnut':
            createNatureEffect(spot);
            break;
        case 'butterfly':
        case 'bee':
        case 'caterpillar':
        case 'ladybug':
        case 'ant':
        case 'spider':
        case 'frog':
        case 'snail':
            createAnimalEffect(spot);
            break;
        case 'rainbow':
        case 'star':
        case 'comet':
        case 'brightstar':
        case 'moon':
        case 'sun':
        case 'diamond':
        case 'crystal':
            createMagicEffect(spot);
            break;
        case 'heart':
        case 'hearts':
        case 'gift':
        case 'flowerbouquet':
        case 'redrose':
        case 'ring':
        case 'loveletter':
        case 'dove':
            createRomanticEffect(spot);
            break;
        case 'fireworks':
        case 'confetti':
        case 'celebration':
        case 'trophy':
        case 'giftbox':
        case 'crown':
        case 'palette':
            createSpecialEffect(spot);
            break;
        default:
            createLovePulseEffect(spot);
    }
}

// Función para actualizar indicadores del Nivel 4
function updateDecorationIndicators() {
    const scoreDisplay = document.getElementById('decoration-score-display');
    const comboDisplay = document.getElementById('decoration-combo-display');
    const specialDisplay = document.getElementById('decoration-special-display');
    const streakDisplay = document.getElementById('decoration-streak-display');
    const combinationsDisplay = document.getElementById('decoration-combinations-display');
    const timerDisplay = document.getElementById('decoration-timer');
    
    if (scoreDisplay) {
        scoreDisplay.textContent = `🎯 Puntos: ${gameState.levelData[4].score}`;
    }
    
    if (comboDisplay) {
        comboDisplay.textContent = `🔥 Combo: ${gameState.levelData[4].combo}`;
    }
    
    if (specialDisplay) {
        specialDisplay.textContent = `✨ Especiales: ${gameState.levelData[4].specialDecorations}`;
    }
    
    if (streakDisplay) {
        streakDisplay.textContent = `🔥 Racha: ${gameState.levelData[4].streak}`;
    }
    
    if (combinationsDisplay) {
        combinationsDisplay.textContent = `💫 Combinaciones: ${gameState.levelData[4].combinations}`;
    }
    
    if (timerDisplay) {
        const elapsed = Math.floor((Date.now() - gameState.levelData[4].startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Función para mostrar popup de puntuación
function showDecorationScorePopup(spot, points, decoration) {
    const popup = document.createElement('div');
    popup.style.cssText = `
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 1.2rem;
        font-weight: bold;
        color: #FFD700;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        animation: floatUp 2s ease-out forwards;
        pointer-events: none;
        z-index: 1000;
    `;
    
    let color = '#FFD700';
    if (decoration.rarity === 'special') color = '#FF69B4';
    if (decoration.rarity === 'rare') color = '#8A2BE2';
    if (decoration.rarity === 'legendary') color = '#FFD700';
    
    popup.style.color = color;
    popup.textContent = `+${points}`;
    
    spot.appendChild(popup);
    
    setTimeout(() => {
        if (popup.parentNode) {
            popup.parentNode.removeChild(popup);
        }
    }, 2000);
}

// Función para crear efectos de fondo del jardín
function createGardenBackgroundEffects(container) {
    // Crear partículas flotantes
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #FFD700, transparent);
            border-radius: 50%;
            pointer-events: none;
            animation: twinkle 3s ease-in-out infinite;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
        `;
        container.appendChild(particle);
    }
}

// Función para iniciar temporizador del Nivel 4
function startDecorationTimer() {
    const updateTimer = () => {
        updateDecorationIndicators();
        if (gameState.levelData[4].decorationsPlaced < gameState.levelData[4].target) {
            setTimeout(updateTimer, 1000);
        }
    };
    updateTimer();
}

// Efectos especiales para diferentes categorías
function createNatureEffect(spot) {
    spot.style.animation = 'natureGlow 2s ease-in-out infinite';
}

function createAnimalEffect(spot) {
    spot.style.animation = 'animalBounce 1.5s ease-in-out infinite';
}

function createMagicEffect(spot) {
    spot.style.animation = 'magicSparkle 2s ease-in-out infinite';
}

function createRomanticEffect(spot) {
    spot.style.animation = 'romanticPulse 1.5s ease-in-out infinite';
}

function createSpecialEffect(spot) {
    spot.style.animation = 'specialGlow 2s ease-in-out infinite';
}

// Función para mostrar pantalla de finalización del Nivel 4 con flores amarillas
function showLevel4CompletionScreen() {
    // Ocultar pantalla de juego
    const gameScreen = document.getElementById('game-screen');
    gameScreen.style.display = 'none';
    
    // Crear pantalla de finalización
    const completionScreen = document.createElement('div');
    completionScreen.id = 'level4-completion-screen';
    completionScreen.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #FFEAA7 0%, #FDCB6E 25%, #E17055 50%, #D63031 75%, #74B9FF 100%);
        background-size: 400% 400%;
        animation: gradientShift 8s ease infinite;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        overflow: hidden;
    `;
    
    // Crear contenedor principal
    const mainContainer = document.createElement('div');
    mainContainer.style.cssText = `
        text-align: center;
        color: white;
        z-index: 1001;
        position: relative;
    `;
    
    // Crear título principal
    const title = document.createElement('h1');
    title.style.cssText = `
        font-size: 3rem;
        margin-bottom: 20px;
        text-shadow: 3px 3px 6px rgba(0,0,0,0.5);
        animation: titleGlow 2s ease-in-out infinite alternate;
    `;
    title.textContent = '🌻 ¡FELICIDADES! 🌻';
    
    // Crear subtítulo
    const subtitle = document.createElement('h2');
    subtitle.style.cssText = `
        font-size: 1.5rem;
        margin-bottom: 30px;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        animation: subtitleFloat 3s ease-in-out infinite;
    `;
    subtitle.textContent = 'Has creado el jardín más hermoso del mundo';
    
    // Crear estadísticas
    const stats = document.createElement('div');
    stats.style.cssText = `
        background: rgba(255,255,255,0.2);
        padding: 20px;
        border-radius: 20px;
        margin: 20px 0;
        backdrop-filter: blur(10px);
        border: 2px solid rgba(255,255,255,0.3);
    `;
    
    const levelData = gameState.levelData[4];
    const timeElapsed = Math.floor((levelData.completionTime - levelData.startTime) / 1000);
    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;
    
    stats.innerHTML = `
        <div style="font-size: 1.2rem; margin-bottom: 15px; font-weight: bold;">📊 Estadísticas del Jardín</div>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 1rem;">
            <div>🎯 Puntos: ${levelData.score}</div>
            <div>🔥 Combo: ${levelData.combo}</div>
            <div>✨ Especiales: ${levelData.specialDecorations}</div>
            <div>💫 Combinaciones: ${levelData.combinations}</div>
            <div>🏡 Decoraciones: ${levelData.decorationsPlaced}</div>
            <div>⏱️ Tiempo: ${minutes}:${seconds.toString().padStart(2, '0')}</div>
        </div>
    `;
    
    // Crear botones
    const buttonContainer = document.createElement('div');
    buttonContainer.style.cssText = `
        display: flex;
        gap: 15px;
        margin-top: 30px;
        flex-wrap: wrap;
        justify-content: center;
    `;
    
    const continueButton = document.createElement('button');
    continueButton.style.cssText = `
        background: linear-gradient(45deg, #00b894, #00a085);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 25px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    continueButton.textContent = 'Continuar';
    continueButton.onclick = () => {
        document.body.removeChild(completionScreen);
        showLevelsScreen();
    };
    
    const restartButton = document.createElement('button');
    restartButton.style.cssText = `
        background: linear-gradient(45deg, #74B9FF, #0984e3);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 25px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    restartButton.textContent = 'Repetir Nivel 4';
    restartButton.onclick = () => {
        document.body.removeChild(completionScreen);
        loadLevel4();
    };
    
    buttonContainer.appendChild(continueButton);
    buttonContainer.appendChild(restartButton);
    
    mainContainer.appendChild(title);
    mainContainer.appendChild(subtitle);
    mainContainer.appendChild(stats);
    mainContainer.appendChild(buttonContainer);
    
    completionScreen.appendChild(mainContainer);
    
    // Crear flores amarillas animadas
    createAnimatedYellowFlowers(completionScreen);
    
    // Agregar al DOM
    document.body.appendChild(completionScreen);
    
    // Guardar progreso
    saveGameProgress();
}

// Función para crear flores amarillas animadas
function createAnimatedYellowFlowers(container) {
    const flowerCount = 50;
    
    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        flower.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 2 + 1}rem;
            color: #FFD700;
            pointer-events: none;
            animation: flowerFloat ${Math.random() * 10 + 5}s linear infinite;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
            z-index: 1000;
        `;
        
        // Seleccionar emoji de flor aleatorio
        const flowerEmojis = ['🌻', '🌼', '🌸', '🌺', '🌷', '🌹', '💐', '🌾'];
        flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
        
        container.appendChild(flower);
    }
    
    // Crear partículas de polen
    createPollenParticles(container);
    
    // Crear efecto de viento
    createWindEffect(container);
}

// Función para crear partículas de polen
function createPollenParticles(container) {
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: radial-gradient(circle, #FFD700, transparent);
            border-radius: 50%;
            pointer-events: none;
            animation: pollenFloat ${Math.random() * 8 + 4}s linear infinite;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
            z-index: 999;
        `;
        
        container.appendChild(particle);
    }
}

// Función para crear efecto de viento
function createWindEffect(container) {
    const wind = document.createElement('div');
    wind.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        animation: windSweep 6s ease-in-out infinite;
        pointer-events: none;
        z-index: 998;
    `;
    
    container.appendChild(wind);
}

// Función para verificar combinaciones especiales
function checkDecorationCombinations(spot, decoration) {
    const garden = document.querySelector('.decoration-spot').parentNode;
    const spots = Array.from(garden.children);
    const currentIndex = parseInt(spot.dataset.index);
    const gridSize = gameState.levelData[4].gridSize;
    
    // Verificar combinaciones horizontales
    checkHorizontalCombinations(spots, currentIndex, gridSize, decoration);
    
    // Verificar combinaciones verticales
    checkVerticalCombinations(spots, currentIndex, gridSize, decoration);
    
    // Verificar combinaciones diagonales
    checkDiagonalCombinations(spots, currentIndex, gridSize, decoration);
    
    // Verificar combinaciones temáticas
    checkThematicCombinations(spots, decoration);
}

function checkHorizontalCombinations(spots, index, gridSize, decoration) {
    const row = Math.floor(index / gridSize);
    const startIndex = row * gridSize;
    const endIndex = startIndex + gridSize;
    
    let sameCategoryCount = 0;
    for (let i = startIndex; i < endIndex; i++) {
        if (spots[i] && spots[i].dataset.decorated) {
            const spotDecoration = JSON.parse(spots[i].dataset.decorationData || '{}');
            if (spotDecoration.category === decoration.category) {
                sameCategoryCount++;
            }
        }
    }
    
    if (sameCategoryCount >= 3) {
        createCombinationEffect(spots, startIndex, endIndex, 'horizontal');
        gameState.levelData[4].combinations++;
    }
}

function checkVerticalCombinations(spots, index, gridSize, decoration) {
    const col = index % gridSize;
    let sameCategoryCount = 0;
    const affectedSpots = [];
    
    for (let i = col; i < spots.length; i += gridSize) {
        if (spots[i] && spots[i].dataset.decorated) {
            const spotDecoration = JSON.parse(spots[i].dataset.decorationData || '{}');
            if (spotDecoration.category === decoration.category) {
                sameCategoryCount++;
                affectedSpots.push(i);
            }
        }
    }
    
    if (sameCategoryCount >= 3) {
        createCombinationEffect(spots, affectedSpots, 'vertical');
        gameState.levelData[4].combinations++;
    }
}

function checkDiagonalCombinations(spots, index, gridSize, decoration) {
    // Diagonal principal
    let sameCategoryCount = 0;
    const affectedSpots = [];
    
    for (let i = 0; i < gridSize; i++) {
        const diagonalIndex = i * gridSize + i;
        if (spots[diagonalIndex] && spots[diagonalIndex].dataset.decorated) {
            const spotDecoration = JSON.parse(spots[diagonalIndex].dataset.decorationData || '{}');
            if (spotDecoration.category === decoration.category) {
                sameCategoryCount++;
                affectedSpots.push(diagonalIndex);
            }
        }
    }
    
    if (sameCategoryCount >= 3) {
        createCombinationEffect(spots, affectedSpots, 'diagonal');
        gameState.levelData[4].combinations++;
    }
}

function checkThematicCombinations(spots, decoration) {
    // Verificar si hay una combinación de todas las categorías
    const categories = new Set();
    spots.forEach(spot => {
        if (spot.dataset.decorated) {
            const spotDecoration = JSON.parse(spot.dataset.decorationData || '{}');
            categories.add(spotDecoration.category);
        }
    });
    
    if (categories.size >= 4) {
        createThematicCombinationEffect();
        gameState.levelData[4].combinations += 2;
    }
}

function createCombinationEffect(spots, affectedIndices, type) {
    const effect = document.createElement('div');
    effect.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, #FFD700, #FFA500);
        border-radius: 15px;
        animation: combinationGlow 1s ease-in-out;
        pointer-events: none;
        z-index: 10;
    `;
    
    if (Array.isArray(affectedIndices)) {
        affectedIndices.forEach(index => {
            if (spots[index]) {
                spots[index].appendChild(effect.cloneNode(true));
            }
        });
    } else {
        for (let i = affectedIndices; i < affectedIndices + 3; i++) {
            if (spots[i]) {
                spots[i].appendChild(effect.cloneNode(true));
            }
        }
    }
    
    // Crear partículas de celebración
    createCombinationParticles(spots[0]);
}

function createThematicCombinationEffect() {
    const garden = document.querySelector('.decoration-spot').parentNode;
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 3rem;
        color: #FFD700;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        animation: thematicCelebration 2s ease-out;
        pointer-events: none;
        z-index: 1000;
    `;
    celebration.textContent = '🎉 COMBINACIÓN TEMÁTICA! 🎉';
    
    garden.appendChild(celebration);
    
    setTimeout(() => {
        if (celebration.parentNode) {
            celebration.parentNode.removeChild(celebration);
        }
    }, 2000);
}

function createCombinationParticles(spot) {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, #FFD700, #FFA500);
            border-radius: 50%;
            pointer-events: none;
            animation: combinationParticle 1s ease-out forwards;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        `;
        
        const angle = (i / 20) * 360;
        const distance = 100 + Math.random() * 50;
        const x = Math.cos(angle * Math.PI / 180) * distance;
        const y = Math.sin(angle * Math.PI / 180) * distance;
        
        particle.style.setProperty('--end-x', `${x}px`);
        particle.style.setProperty('--end-y', `${y}px`);
        
        spot.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}
}

function showRomanticMessage(level, index) {
    const messageArea = document.getElementById('romantic-message');
    const messages = romanticMessages[level];
    
    if (messages && messages[index]) {
        messageArea.innerHTML = `<p>${messages[index]}</p>`;
        
        // Efecto especial para el mensaje
        messageArea.style.animation = 'messageAppear 0.5s ease-out';
        setTimeout(() => {
            messageArea.style.animation = '';
        }, 500);
    }
}

// Función para mostrar mensajes especiales
function showSpecialMessage(type, customMessage = null) {
    const messageArea = document.getElementById('romantic-message');
    let message = customMessage;
    
    if (!message) {
        const messages = specialMessages[type];
        if (messages) {
            message = messages[Math.floor(Math.random() * messages.length)];
        }
    }
    
    if (message) {
        messageArea.innerHTML = `<p>${message}</p>`;
        
        // Efecto especial para mensajes importantes
        messageArea.style.background = 'linear-gradient(45deg, #FFEAA7, #FDCB6E)';
        messageArea.style.animation = 'messageAppear 0.8s ease-out';
        
        setTimeout(() => {
            messageArea.style.background = 'linear-gradient(45deg, #FFEAA7, #FDCB6E)';
            messageArea.style.animation = '';
        }, 800);
    }
}

// Función para mostrar mensaje romántico aleatorio ocasionalmente
function showRandomRomanticMessage() {
    const message = randomRomanticMessages[Math.floor(Math.random() * randomRomanticMessages.length)];
    showSpecialMessage(null, message);
}

// Función para mostrar mensaje de bienvenida
function showWelcomeMessage() {
    showSpecialMessage('welcome');
}

// Función para mostrar mensaje de motivación
function showMotivationMessage() {
    showSpecialMessage('motivation');
}

// Función para mostrar mensaje de celebración
function showCelebrationMessage() {
    showSpecialMessage('celebration');
}

function showFinalScreen() {
    showScreen('final');
    
    // Mostrar mensaje de celebración especial
    setTimeout(() => {
        showCelebrationMessage();
    }, 1000);
    
    // Mostrar mensajes románticos finales secuencialmente
    let messageIndex = 0;
    const finalMessages = romanticMessages.final;
    
    const showNextFinalMessage = () => {
        if (messageIndex < finalMessages.length) {
            const messageArea = document.getElementById('final-message');
            messageArea.innerHTML = `<p>${finalMessages[messageIndex]}</p>`;
            messageIndex++;
            
            setTimeout(showNextFinalMessage, 3000); // Mostrar siguiente mensaje en 3 segundos
        }
    };
    
    // Empezar a mostrar mensajes después de 2 segundos
    setTimeout(showNextFinalMessage, 2000);
}

function updateLevelProgress() {
    const levelProgress = document.getElementById('level-progress');
    const level = gameState.currentLevel;
    const data = gameState.levelData[level];
    
    let progressText = '';
    switch(level) {
        case 1:
            progressText = `${data.flowersPlanted}/${data.target} flores`;
            break;
        case 2:
            progressText = `${data.matches}/${data.target / 2} parejas`;
            break;
        case 3:
            progressText = `${data.flowersCaught}/${data.target} flores`;
            break;
        case 4:
            progressText = `${data.decorationsPlaced}/${data.target} decoraciones`;
            break;
    }
    
    levelProgress.textContent = progressText;
}

function checkLevelComplete(level) {
    const data = gameState.levelData[level];
    let isComplete = false;
    
    switch(level) {
        case 1:
            isComplete = data.flowersPlanted >= data.target;
            break;
        case 2:
            isComplete = data.matches >= data.target / 2;
            break;
        case 3:
            isComplete = data.flowersCaught >= data.target;
            break;
        case 4:
            isComplete = data.decorationsPlaced >= data.target;
            break;
    }
    
    if (isComplete) {
        completeLevel(level);
    }
}

function completeLevel(level) {
    if (!gameState.completedLevels.includes(level)) {
        gameState.completedLevels.push(level);
        
        // Verificar logros
        checkAchievements();
        
        // Verificar si se completó todo el juego
        if (gameState.completedLevels.length === 4) {
            showGameCompleteScreen();
            return;
        }
        
        // Mostrar pantalla especial para Nivel 4
        if (level === 4) {
            showLevel4CompletionScreen();
            return;
        }
        
        // Mostrar transición espectacular
        showLevelTransition(level);
        
        // Guardar progreso
        saveGameProgress();
    }
    
    // Mostrar mensaje de nivel completado (aleatorio)
    const completeMessage = document.getElementById('complete-message');
    const messages = levelCompleteMessages[level];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    completeMessage.innerHTML = `<p>${randomMessage}</p>`;
    
    // Mostrar pantalla de nivel completado
    setTimeout(() => {
        showScreen('level-complete');
    }, 1500);
    
    // Actualizar display de niveles
    updateLevelsDisplay();
}

function updateLevelsDisplay() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const levelCards = document.querySelectorAll('.level-card');
    
    // Actualizar barra de progreso
    const progressPercentage = (gameState.completedLevels.length / 4) * 100;
    progressFill.style.width = `${progressPercentage}%`;
    progressText.textContent = `${gameState.completedLevels.length} de 4 niveles completados`;
    
    // Actualizar tarjetas de niveles
    levelCards.forEach((card, index) => {
        const level = index + 1;
        
        if (gameState.completedLevels.includes(level)) {
            card.classList.remove('locked');
            card.classList.add('unlocked');
            card.querySelector('.level-status').textContent = 'Completado';
            card.querySelector('.level-status').style.background = '#00b894';
        } else if (level === 1 || gameState.completedLevels.includes(level - 1)) {
            card.classList.remove('locked');
            card.classList.add('unlocked');
            card.querySelector('.level-status').textContent = 'Disponible';
            card.querySelector('.level-status').style.background = '#74B9FF';
        } else {
            card.classList.add('locked');
            card.classList.remove('unlocked');
            card.querySelector('.level-status').textContent = 'Bloqueado';
            card.querySelector('.level-status').style.background = '#ddd';
        }
    });
}

function createFloatingParticles() {
    const container = document.querySelector('body');
    
    // Ajustar frecuencia según dispositivo
    const interval = window.isMobile ? 2500 : 1500;
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'flower-particle';
        particle.innerHTML = ['🌻', '🌼', '🌸', '🌺', '🌷', '🌹', '💕', '✨'][Math.floor(Math.random() * 8)];
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = '-50px';
        
        // Agregar efecto de brillo ocasional (menos frecuente en móviles)
        if (Math.random() < (window.isMobile ? 0.2 : 0.3)) {
            particle.classList.add('twinkle-effect');
        }
        
        container.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 3000);
    }, interval);
}

// Función para crear efectos de partículas mágicas
function createMagicParticles(element, count = 8) {
    const rect = element.getBoundingClientRect();
    
    // Reducir cantidad de partículas en móviles para mejor rendimiento
    const actualCount = window.isMobile ? Math.min(count, 6) : count;
    
    for (let i = 0; i < actualCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-effect';
        
        const particles = ['✨', '💫', '⭐', '🌟', '💖', '💕', '💗', '💓'];
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        
        particle.style.left = (rect.left + rect.width / 2) + 'px';
        particle.style.top = (rect.top + rect.height / 2) + 'px';
        
        // Agregar clase específica según el tipo de partícula
        if (particle.innerHTML.includes('💖') || particle.innerHTML.includes('💕')) {
            particle.classList.add('heart-particle');
        } else if (particle.innerHTML.includes('⭐') || particle.innerHTML.includes('🌟')) {
            particle.classList.add('star-particle');
        } else {
            particle.classList.add('flower-particle-effect');
        }
        
        document.body.appendChild(particle);
        
        // Duración más corta en móviles
        const duration = window.isMobile ? 1500 : 2000;
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, duration);
    }
}

// Función para crear efecto de corazón latiendo
function createHeartBeatEffect(element) {
    element.classList.add('heart-beat-effect');
    
    setTimeout(() => {
        element.classList.remove('heart-beat-effect');
    }, 3000);
}

// Función para crear efecto de pulso de amor
function createLovePulseEffect(element) {
    element.classList.add('love-pulse-effect');
    
    setTimeout(() => {
        element.classList.remove('love-pulse-effect');
    }, 4000);
}

// Función para crear efecto de brillo
function createGlowEffect(element) {
    element.classList.add('glow-effect');
    
    setTimeout(() => {
        element.classList.remove('glow-effect');
    }, 2000);
}

// Función para crear efecto de florecimiento
function createFlowerBloomEffect(element) {
    element.style.animation = 'flowerBloom 1s ease-out forwards';
    
    setTimeout(() => {
        element.style.animation = '';
    }, 1000);
}

// Nuevas funciones para el Nivel 1 mejorado
function createSeedPlantingEffect(element) {
    // Efecto de tierra removida
    element.style.animation = 'bounce 0.5s ease-out';
    
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
    
    // Crear partículas de tierra
    createMagicParticles(element, 4);
}

function createWaterEffect(element) {
    const rect = element.getBoundingClientRect();
    
    // Crear gotas de agua mejoradas
    for (let i = 0; i < 8; i++) {
        const droplet = document.createElement('div');
        droplet.className = 'water-droplet';
        droplet.innerHTML = '💧';
        droplet.style.cssText = `
            position: absolute;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top - 20}px;
            pointer-events: none;
            z-index: 1000;
            font-size: 1.2rem;
        `;
        
        document.body.appendChild(droplet);
        
        setTimeout(() => {
            if (droplet.parentNode) {
                droplet.remove();
            }
        }, 1000);
    }
    
    // Efecto de ondas en el elemento
    createRippleEffect(element);
    
    // Efecto de brillo mejorado
    element.style.animation = 'bounce 0.5s ease-out';
    
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

function createButterfly(element) {
    const rect = element.getBoundingClientRect();
    
    const butterfly = document.createElement('div');
    butterfly.className = 'butterfly';
    butterfly.innerHTML = '🦋';
    butterfly.style.left = (rect.left + rect.width / 2) + 'px';
    butterfly.style.top = (rect.top + rect.height / 2) + 'px';
    
    document.body.appendChild(butterfly);
    
    setTimeout(() => {
        if (butterfly.parentNode) {
            butterfly.remove();
        }
    }, 3000);
}

function createPetals(element) {
    const rect = element.getBoundingClientRect();
    
    // Crear pétalos cayendo
    for (let i = 0; i < 6; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.innerHTML = '🌸';
        petal.style.left = (rect.left + Math.random() * rect.width) + 'px';
        petal.style.top = (rect.top - 30) + 'px';
        
        document.body.appendChild(petal);
        
        setTimeout(() => {
            if (petal.parentNode) {
                petal.remove();
            }
        }, 2000);
    }
}

function updateFlowerCounter() {
    const counter = document.getElementById('flowers-counter');
    if (counter) {
        counter.textContent = `Flores plantadas: ${gameState.levelData[1].flowersPlanted}/${gameState.levelData[1].target}`;
        
        // Efecto de actualización mejorado
        counter.classList.add('love-pulse');
        
        setTimeout(() => {
            counter.classList.remove('love-pulse');
        }, 2000);
    }
}

// Nuevas funciones de efectos espectaculares
function createRippleEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 3; i++) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255, 105, 180, 0.6);
            border-radius: 50%;
            left: ${rect.left + rect.width / 2 - 10}px;
            top: ${rect.top + rect.height / 2 - 10}px;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 1000);
    }
}

function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-effect';
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: absolute;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            pointer-events: none;
            z-index: 1000;
            font-size: 1.2rem;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 1500);
    }
}

function createCrystalShine(element) {
    element.classList.add('crystal-shine');
    
    setTimeout(() => {
        element.classList.remove('crystal-shine');
    }, 2000);
}

function createRainbowGlow(element) {
    element.classList.add('rainbow-glow');
    
    setTimeout(() => {
        element.classList.remove('rainbow-glow');
    }, 3000);
}

function createBreatheEffect(element) {
    element.classList.add('breathe-effect');
    
    setTimeout(() => {
        element.classList.remove('breathe-effect');
    }, 3000);
}

function createMorphingEffect(element) {
    element.classList.add('morphing');
    
    setTimeout(() => {
        element.classList.remove('morphing');
    }, 4000);
}

function createFloatUpParticles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.className = 'float-up';
        particle.innerHTML = ['💕', '✨', '🌟', '💖', '💫', '⭐'][Math.floor(Math.random() * 6)];
        particle.style.cssText = `
            position: absolute;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + rect.height}px;
            pointer-events: none;
            z-index: 1000;
            font-size: 1.1rem;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 2000);
    }
}

// Función para crear efectos de clima según la estación
function createWeatherEffects(container, season) {
    switch(season) {
        case 'spring':
            createRainEffect(container);
            break;
        case 'summer':
            createSunshineEffect(container);
            break;
        case 'autumn':
            createLeafFallEffect(container);
            break;
        case 'winter':
            createSnowEffect(container);
            break;
    }
}

function createRainEffect(container) {
    for (let i = 0; i < 20; i++) {
        const rain = document.createElement('div');
        rain.className = 'rain-effect';
        rain.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
            animation-duration: ${0.5 + Math.random() * 1}s;
        `;
        container.appendChild(rain);
    }
}

function createSnowEffect(container) {
    for (let i = 0; i < 15; i++) {
        const snow = document.createElement('div');
        snow.className = 'snow-effect';
        snow.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
            animation-duration: ${2 + Math.random() * 2}s;
        `;
        container.appendChild(snow);
    }
}

function createSunshineEffect(container) {
    const sunshine = document.createElement('div');
    sunshine.className = 'sunshine-effect';
    sunshine.innerHTML = '☀️';
    sunshine.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        font-size: 2rem;
        z-index: 10;
    `;
    container.appendChild(sunshine);
}

function createLeafFallEffect(container) {
    for (let i = 0; i < 8; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf-fall';
        leaf.innerHTML = '🍂';
        leaf.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
        `;
        container.appendChild(leaf);
    }
}

// Función para efectos especiales de flores especiales
function createSpecialFlowerEffects(element, flowerType) {
    const rect = element.getBoundingClientRect();
    
    // Efecto de arcoíris para flores especiales
    createRainbowGlow(element);
    
    // Efecto de transformación
    createMorphingEffect(element);
    
    // Partículas especiales según el tipo
    if (flowerType.emoji === '🦋') {
        // Mariposa especial - crear múltiples mariposas
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                createButterfly(element);
            }, i * 500);
        }
    } else if (flowerType.emoji === '☀️') {
        // Sol especial - crear rayos de sol
        createSunRays(element);
    } else if (flowerType.emoji === '🌙') {
        // Luna especial - crear estrellas
        createStars(element);
    } else if (flowerType.emoji === '⭐') {
        // Estrella especial - crear constelación
        createConstellation(element);
    }
    
    // Efecto de "explosión de amor" especial
    createLoveExplosion(element);
}

function createSunRays(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const ray = document.createElement('div');
        ray.innerHTML = '☀️';
        ray.style.cssText = `
            position: absolute;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 2s ease-out forwards;
            transform: rotate(${i * 45}deg);
        `;
        
        document.body.appendChild(ray);
        
        setTimeout(() => {
            if (ray.parentNode) {
                ray.remove();
            }
        }, 2000);
    }
}

function createStars(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 12; i++) {
        const star = document.createElement('div');
        star.innerHTML = '⭐';
        star.style.cssText = `
            position: absolute;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            font-size: 1rem;
            pointer-events: none;
            z-index: 1000;
            animation: sparkle 2s ease-in-out infinite;
        `;
        
        document.body.appendChild(star);
        
        setTimeout(() => {
            if (star.parentNode) {
                star.remove();
            }
        }, 3000);
    }
}

function createConstellation(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const star = document.createElement('div');
        star.innerHTML = '✨';
        star.style.cssText = `
            position: absolute;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            font-size: 1.2rem;
            pointer-events: none;
            z-index: 1000;
            animation: crystalShine 3s ease-in-out infinite;
        `;
        
        document.body.appendChild(star);
        
        setTimeout(() => {
            if (star.parentNode) {
                star.remove();
            }
        }, 3000);
    }
}

function createLoveExplosion(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.cssText = `
            position: absolute;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1.3rem;
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 2.5s ease-out forwards;
            transform: translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px);
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 2500);
    }
}

function createFlowerParticles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'flower-particle';
        particle.innerHTML = '🌻';
        particle.style.left = (rect.left + rect.width / 2) + 'px';
        particle.style.top = (rect.top + rect.height / 2) + 'px';
        particle.style.fontSize = '1rem';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 3000);
    }
}

function createWaterDroplets(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 3; i++) {
        const droplet = document.createElement('div');
        droplet.innerHTML = '💧';
        droplet.style.cssText = `
            position: absolute;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + rect.height}px;
            font-size: 0.8rem;
            animation: dropletFall 1s ease-out forwards;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(droplet);
        
        setTimeout(() => {
            if (droplet.parentNode) {
                droplet.remove();
            }
        }, 1000);
    }
}

function createCelebrationEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = ['✨', '💫', '⭐'][Math.floor(Math.random() * 3)];
        sparkle.style.cssText = `
            position: absolute;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1rem;
            animation: sparkleEffect 1s ease-out forwards;
            pointer-events: none;
            z-index: 1000;
        `;
        
        // Animación CSS para el efecto de chispa
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkleEffect {
                0% {
                    transform: translate(0, 0) scale(0);
                    opacity: 1;
                }
                100% {
                    transform: translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px) scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
            if (style.parentNode) {
                style.remove();
            }
        }, 1000);
    }
}

function createFlowerCatchEffect(element, flowerType) {
    const rect = element.getBoundingClientRect();
    
    // Crear múltiples efectos de partículas
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = flowerType;
        particle.style.cssText = `
            position: absolute;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 0.8rem;
            animation: flowerParticleEffect 1.2s ease-out forwards;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 1200);
    }
    
    // Crear efecto de chispas
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = ['✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 4)];
        sparkle.style.cssText = `
            position: absolute;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1.2rem;
            animation: sparkleEffect 1.5s ease-out forwards;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 1500);
    }
    
    // Agregar animación CSS para el efecto de partículas de flores
    if (!document.getElementById('flower-particle-animation')) {
        const style = document.createElement('style');
        style.id = 'flower-particle-animation';
        style.textContent = `
            @keyframes flowerParticleEffect {
                0% {
                    transform: translate(0, 0) scale(1) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px) scale(0.3) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function createDecorationCelebrationEffect(element, decorationType) {
    const rect = element.getBoundingClientRect();
    
    // Efecto especial basado en el tipo de decoración
    if (decorationType === '🏡') {
        // Efecto especial para la casa
        for (let i = 0; i < 8; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: absolute;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                font-size: 1rem;
                animation: heartFloat 2s ease-out forwards;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 2000);
        }
    } else if (['🌻', '🌼', '🌸', '🌺', '🌷', '🌹', '💐'].includes(decorationType)) {
        // Efecto especial para flores
        for (let i = 0; i < 10; i++) {
            const petal = document.createElement('div');
            petal.innerHTML = '🌸';
            petal.style.cssText = `
                position: absolute;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                font-size: 0.8rem;
                animation: petalFall 1.5s ease-out forwards;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(petal);
            
            setTimeout(() => {
                if (petal.parentNode) {
                    petal.remove();
                }
            }, 1500);
        }
    } else if (['🌳', '🌿', '🍀', '🌾', '🌱'].includes(decorationType)) {
        // Efecto especial para plantas
        for (let i = 0; i < 6; i++) {
            const leaf = document.createElement('div');
            leaf.innerHTML = '🍃';
            leaf.style.cssText = `
                position: absolute;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                font-size: 0.9rem;
                animation: leafFloat 1.8s ease-out forwards;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(leaf);
            
            setTimeout(() => {
                if (leaf.parentNode) {
                    leaf.remove();
                }
            }, 1800);
        }
    } else {
        // Efecto general para otros elementos
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = ['✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 4)];
            sparkle.style.cssText = `
                position: absolute;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                font-size: 1.1rem;
                animation: sparkleEffect 1.5s ease-out forwards;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.remove();
                }
            }, 1500);
        }
    }
    
    // Agregar animaciones CSS específicas para decoraciones
    if (!document.getElementById('decoration-animations')) {
        const style = document.createElement('style');
        style.id = 'decoration-animations';
        style.textContent = `
            @keyframes heartFloat {
                0% {
                    transform: translate(0, 0) scale(0);
                    opacity: 1;
                }
                100% {
                    transform: translate(${(Math.random() - 0.5) * 150}px, ${-100 - Math.random() * 50}px) scale(1);
                    opacity: 0;
                }
            }
            @keyframes petalFall {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(${(Math.random() - 0.5) * 120}px, 80px) rotate(360deg);
                    opacity: 0;
                }
            }
            @keyframes leafFloat {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(${(Math.random() - 0.5) * 100}px, ${-60 - Math.random() * 40}px) rotate(180deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function saveGameProgress() {
    const saveData = {
        completedLevels: gameState.completedLevels,
        levelData: gameState.levelData,
        totalTimePlayed: gameState.totalTimePlayed || 0,
        startTime: gameState.startTime || Date.now(),
        lastPlayed: Date.now(),
        version: '1.0.0',
        playerName: gameState.playerName || 'Mi Amor',
        achievements: gameState.achievements || [],
        statistics: gameState.statistics || {
            totalFlowersPlanted: 0,
            totalPairsMatched: 0,
            totalFlowersCaught: 0,
            totalDecorationsPlaced: 0,
            perfectLevels: [],
            quickestCompletions: {}
        }
    };
    
    localStorage.setItem('flowerGameProgress', JSON.stringify(saveData));
    
    // Mostrar confirmación visual de guardado
    showSaveConfirmation();
}

function showSaveConfirmation() {
    const confirmation = document.createElement('div');
    confirmation.id = 'save-confirmation';
    confirmation.innerHTML = '💾 Progreso guardado';
    confirmation.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #00b894, #00a085);
        color: white;
        padding: 10px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 2s forwards;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(confirmation);
    
    setTimeout(() => {
        if (confirmation.parentNode) {
            confirmation.remove();
        }
    }, 3000);
}

function loadGameProgress() {
    const saved = localStorage.getItem('flowerGameProgress');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            
            // Cargar datos básicos
            gameState.completedLevels = data.completedLevels || [];
            gameState.levelData = { ...gameState.levelData, ...data.levelData };
            
            // Cargar datos extendidos si existen
            gameState.totalTimePlayed = data.totalTimePlayed || 0;
            gameState.startTime = data.startTime || Date.now();
            gameState.playerName = data.playerName || 'Mi Amor';
            gameState.achievements = data.achievements || [];
            gameState.statistics = data.statistics || {
                totalFlowersPlanted: 0,
                totalPairsMatched: 0,
                totalFlowersCaught: 0,
                totalDecorationsPlaced: 0,
                perfectLevels: [],
                quickestCompletions: {}
            };
            
            // Calcular tiempo total jugado
            if (data.lastPlayed) {
                const timeSinceLastPlay = Date.now() - data.lastPlayed;
                if (timeSinceLastPlay < 24 * 60 * 60 * 1000) { // Menos de 24 horas
                    gameState.totalTimePlayed += timeSinceLastPlay;
                }
            }
            
            console.log('💾 Progreso cargado exitosamente');
            console.log('Niveles completados:', gameState.completedLevels);
            console.log('Tiempo total jugado:', Math.round(gameState.totalTimePlayed / 1000 / 60), 'minutos');
            
        } catch (error) {
            console.error('Error al cargar el progreso:', error);
            // Si hay error, usar datos por defecto
            gameState.completedLevels = [];
            gameState.statistics = {
                totalFlowersPlanted: 0,
                totalPairsMatched: 0,
                totalFlowersCaught: 0,
                totalDecorationsPlaced: 0,
                perfectLevels: [],
                quickestCompletions: {}
            };
        }
    } else {
        console.log('🎮 Primera vez jugando - Iniciando nuevo progreso');
        // Inicializar estadísticas para nuevos jugadores
        gameState.statistics = {
            totalFlowersPlanted: 0,
            totalPairsMatched: 0,
            totalFlowersCaught: 0,
            totalDecorationsPlaced: 0,
            perfectLevels: [],
            quickestCompletions: {}
        };
    }
}

function resetGame() {
    // Confirmar reset
    if (confirm('¿Estás seguro de que quieres reiniciar todo el progreso? Esta acción no se puede deshacer.')) {
        gameState = {
            currentLevel: 0,
            completedLevels: [],
            currentScreen: 'welcome',
            levelData: {
                1: { flowersPlanted: 0, flowersWatered: 0, target: 5 },
                2: { cardsFlipped: 0, matches: 0, target: 6 },
                3: { flowersCaught: 0, target: 10 },
                4: { decorationsPlaced: 0, target: 8 }
            },
            totalTimePlayed: 0,
            startTime: Date.now(),
            playerName: 'Mi Amor',
            achievements: [],
            statistics: {
                totalFlowersPlanted: 0,
                totalPairsMatched: 0,
                totalFlowersCaught: 0,
                totalDecorationsPlaced: 0,
                perfectLevels: [],
                quickestCompletions: {}
            }
        };
        
        localStorage.removeItem('flowerGameProgress');
        
        // Resetear variables del juego
        flippedCards = [];
        matchedPairs = 0;
        
        // Mostrar confirmación de reset
        showResetConfirmation();
    }
}

function showResetConfirmation() {
    const confirmation = document.createElement('div');
    confirmation.innerHTML = '🔄 Progreso reiniciado';
    confirmation.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #e17055, #d63031);
        color: white;
        padding: 10px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 2s forwards;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(confirmation);
    
    setTimeout(() => {
        if (confirmation.parentNode) {
            confirmation.remove();
        }
    }, 3000);
}

// Función para actualizar estadísticas
function updateStatistics(level, action, value = 1) {
    if (!gameState.statistics) {
        gameState.statistics = {
            totalFlowersPlanted: 0,
            totalPairsMatched: 0,
            totalFlowersCaught: 0,
            totalDecorationsPlaced: 0,
            perfectLevels: [],
            quickestCompletions: {}
        };
    }
    
    switch(level) {
        case 1:
            if (action === 'flowerPlanted') {
                gameState.statistics.totalFlowersPlanted += value;
            }
            break;
        case 2:
            if (action === 'pairMatched') {
                gameState.statistics.totalPairsMatched += value;
            }
            break;
        case 3:
            if (action === 'flowerCaught') {
                gameState.statistics.totalFlowersCaught += value;
            }
            break;
        case 4:
            if (action === 'decorationPlaced') {
                gameState.statistics.totalDecorationsPlaced += value;
            }
            break;
    }
    
    // Guardar automáticamente
    saveGameProgress();
}

// Función para verificar y otorgar logros
function checkAchievements() {
    if (!gameState.achievements) {
        gameState.achievements = [];
    }
    
    const achievements = gameState.achievements;
    const stats = gameState.statistics;
    
    // Logro: Primer nivel completado
    if (gameState.completedLevels.length >= 1 && !achievements.includes('firstLevel')) {
        achievements.push('firstLevel');
        showAchievement('firstLevel', '🌟 ¡Primer Nivel!', 'Has completado tu primer nivel del amor');
        showSpecialMessage(null, '💕 ¡Felicidades! Has dado el primer paso en nuestro jardín del amor...');
        
        // Efecto especial para el primer logro
        setTimeout(() => {
            createMagicParticles(document.body, 20);
        }, 500);
    }
    
    // Logro: Todos los niveles completados
    if (gameState.completedLevels.length >= 4 && !achievements.includes('allLevels')) {
        achievements.push('allLevels');
        showAchievement('allLevels', '🏆 ¡Maestro del Amor!', 'Has completado todos los niveles');
        showSpecialMessage(null, '🏆 ¡INCREÍBLE! Eres la Maestra del Amor. Has completado nuestro jardín perfecto...');
        
        // Efecto espectacular para completar todos los niveles
        setTimeout(() => {
            createMagicParticles(document.body, 30);
            createMagicParticles(document.body, 30);
            createMagicParticles(document.body, 30);
        }, 1000);
    }
    
    // Logro: 50 flores plantadas
    if (stats.totalFlowersPlanted >= 50 && !achievements.includes('flowerMaster')) {
        achievements.push('flowerMaster');
        showAchievement('flowerMaster', '🌻 Maestro de Flores', 'Has plantado 50 flores del amor');
    }
    
    // Logro: 20 parejas encontradas
    if (stats.totalPairsMatched >= 20 && !achievements.includes('memoryMaster')) {
        achievements.push('memoryMaster');
        showAchievement('memoryMaster', '🧩 Maestro de Memoria', 'Has encontrado 20 parejas perfectas');
    }
    
    // Logro: 100 flores capturadas
    if (stats.totalFlowersCaught >= 100 && !achievements.includes('flowerHunter')) {
        achievements.push('flowerHunter');
        showAchievement('flowerHunter', '🎯 Cazador de Flores', 'Has capturado 100 flores');
    }
    
    // Logro: 50 decoraciones colocadas
    if (stats.totalDecorationsPlaced >= 50 && !achievements.includes('gardenMaster')) {
        achievements.push('gardenMaster');
        showAchievement('gardenMaster', '🏡 Maestro del Jardín', 'Has decorado 50 espacios');
    }
}

function showAchievement(id, title, description) {
    const achievement = document.createElement('div');
    achievement.id = `achievement-${id}`;
    achievement.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <div style="font-size: 2rem;">${title.split(' ')[0]}</div>
            <div>
                <div style="font-weight: bold; font-size: 1.1rem;">${title}</div>
                <div style="font-size: 0.9rem; opacity: 0.8;">${description}</div>
            </div>
        </div>
    `;
    achievement.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #fdcb6e, #e17055);
        color: white;
        padding: 20px;
        border-radius: 15px;
        font-size: 1rem;
        z-index: 10000;
        animation: achievementPop 0.8s ease-out, fadeOut 0.5s ease-out 4s forwards;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        max-width: 300px;
        text-align: left;
    `;
    
    document.body.appendChild(achievement);
    
    setTimeout(() => {
        if (achievement.parentNode) {
            achievement.remove();
        }
    }, 5000);
}

function showStatsScreen() {
    showScreen('stats');
    updateStatsDisplay();
}

function updateStatsDisplay() {
    const stats = gameState.statistics || {
        totalFlowersPlanted: 0,
        totalPairsMatched: 0,
        totalFlowersCaught: 0,
        totalDecorationsPlaced: 0
    };
    
    // Actualizar estadísticas principales
    document.getElementById('stat-flowers-planted').textContent = stats.totalFlowersPlanted || 0;
    document.getElementById('stat-pairs-matched').textContent = stats.totalPairsMatched || 0;
    document.getElementById('stat-flowers-caught').textContent = stats.totalFlowersCaught || 0;
    document.getElementById('stat-decorations-placed').textContent = stats.totalDecorationsPlaced || 0;
    
    // Actualizar tiempo de juego
    const totalMinutes = Math.round((gameState.totalTimePlayed || 0) / 1000 / 60);
    document.getElementById('total-time-played').textContent = `Tiempo total: ${totalMinutes} minutos`;
    
    // Actualizar logros
    updateAchievementsDisplay();
}

function updateAchievementsDisplay() {
    const achievementsList = document.getElementById('achievements-list');
    const achievements = gameState.achievements || [];
    
    if (achievements.length === 0) {
        achievementsList.innerHTML = `
            <p style="color: #636e72; text-align: center; margin: 20px 0;">
                ¡Completa niveles para desbloquear logros!
            </p>
        `;
        return;
    }
    
    const achievementData = {
        'firstLevel': { icon: '🌟', title: '¡Primer Nivel!', description: 'Has completado tu primer nivel del amor' },
        'allLevels': { icon: '🏆', title: '¡Maestro del Amor!', description: 'Has completado todos los niveles' },
        'flowerMaster': { icon: '🌻', title: 'Maestro de Flores', description: 'Has plantado 50 flores del amor' },
        'memoryMaster': { icon: '🧩', title: 'Maestro de Memoria', description: 'Has encontrado 20 parejas perfectas' },
        'flowerHunter': { icon: '🎯', title: 'Cazador de Flores', description: 'Has capturado 100 flores' },
        'gardenMaster': { icon: '🏡', title: 'Maestro del Jardín', description: 'Has decorado 50 espacios' }
    };
    
    achievementsList.innerHTML = '';
    
    achievements.forEach(achievementId => {
        const achievement = achievementData[achievementId];
        if (achievement) {
            const achievementElement = document.createElement('div');
            achievementElement.className = 'achievement-item';
            achievementElement.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-text">
                    <h4>${achievement.title}</h4>
                    <p>${achievement.description}</p>
                </div>
            `;
            achievementsList.appendChild(achievementElement);
        }
    });
}

// ===== NUEVAS FUNCIONES PARA NIVEL 2 MEJORADO =====

// Función para iniciar el temporizador
function startTimer() {
    const timerElement = document.getElementById('timer');
    if (!timerElement) return;
    
    const startTime = gameState.levelData[2].startTime;
    
    const updateTimer = () => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (!document.querySelector('.memory-card:not(.matched)')) {
            return; // Juego terminado
        }
        
        requestAnimationFrame(updateTimer);
    };
    
    updateTimer();
}

// Función para crear efectos de coincidencia
function createMatchEffects(card1, card2, points) {
    // Efectos de baile
    card1.classList.add('card-dance');
    card2.classList.add('card-dance');
    
    // Efectos de chispa
    createSparkleBurst(card1);
    createSparkleBurst(card2);
    
    // Efectos especiales según el tipo de flor
    const effect1 = card1.dataset.effect;
    const effect2 = card2.dataset.effect;
    
    if (effect1 === 'heart' || effect2 === 'heart') {
        createHeartExplosion(card1);
    }
    if (effect1 === 'butterfly' || effect2 === 'butterfly') {
        createButterflySwarm(card1);
    }
    if (effect1 === 'star' || effect2 === 'star') {
        createStarShower(card1);
    }
    if (effect1 === 'sun' || effect2 === 'sun') {
        createSunRays(card1);
    }
    if (effect1 === 'moon' || effect2 === 'moon') {
        createMoonBeams(card1);
    }
    if (effect1 === 'magic' || effect2 === 'magic') {
        createMagicExplosion(card1);
    }
    
    // Mostrar popup de puntos
    showScorePopup(card1, points);
    
    // Efectos de partículas
    createMagicParticles(card1, 12);
    createMagicParticles(card2, 12);
    
    // Limpiar animaciones después de un tiempo
    setTimeout(() => {
        card1.classList.remove('card-dance');
        card2.classList.remove('card-dance');
    }, 1500);
}

// Función para crear efectos de error
function createErrorEffects(card1, card2) {
    // Efecto de shake mejorado
    card1.style.animation = 'shake 0.6s ease-in-out';
    card2.style.animation = 'shake 0.6s ease-in-out';
    
    // Efecto de "error" visual
    card1.style.filter = 'hue-rotate(180deg) brightness(0.7)';
    card2.style.filter = 'hue-rotate(180deg) brightness(0.7)';
    
    // Voltear cartas de nuevo
    setTimeout(() => {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        
        // Ocultar las flores
        const cardContent1 = card1.querySelector('.card-content') || card1;
        const cardContent2 = card2.querySelector('.card-content') || card2;
        if (cardContent1) cardContent1.textContent = '?';
        if (cardContent2) cardContent2.textContent = '?';
        
        card1.style.animation = '';
        card2.style.animation = '';
        card1.style.filter = '';
        card2.style.filter = '';
    }, 600);
}

// Función para actualizar contador de parejas
function updatePairsCounter() {
    const counter = document.getElementById('pairs-counter');
    const scoreElement = document.getElementById('score');
    const comboElement = document.getElementById('combo');
    
    if (counter) {
        const totalPairs = gameState.levelData[2].target / 2;
        counter.textContent = `Parejas encontradas: ${matchedPairs}/${totalPairs}`;
        
        // Efecto de combo
        if (gameState.levelData[2].combo > 1) {
            counter.classList.add('combo-effect');
            setTimeout(() => counter.classList.remove('combo-effect'), 1000);
        }
    }
    
    if (scoreElement) {
        scoreElement.textContent = gameState.levelData[2].score;
    }
    
    if (comboElement) {
        comboElement.textContent = gameState.levelData[2].combo;
    }
}

// Función para mostrar popup de puntos
function showScorePopup(element, points) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = `+${points}`;
    popup.style.left = element.offsetLeft + 'px';
    popup.style.top = element.offsetTop + 'px';
    
    element.parentElement.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 2000);
}

// Función para crear efectos de fondo del juego de memoria
function createMemoryGameEffects(container) {
    // Crear partículas flotantes
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #FFD700, transparent);
            border-radius: 50%;
            pointer-events: none;
            animation: twinkle 3s ease-in-out infinite;
            animation-delay: ${i * 0.5}s;
        `;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        container.appendChild(particle);
    }
}

// Función para crear explosión de chispas
function createSparkleBurst(element) {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            animation: sparkleBurst 1s ease-out forwards;
        `;
        sparkle.style.left = element.offsetLeft + element.offsetWidth / 2 + 'px';
        sparkle.style.top = element.offsetTop + element.offsetHeight / 2 + 'px';
        sparkle.style.transform = `rotate(${i * 45}deg) translateX(30px)`;
        
        element.parentElement.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Función para crear explosión de corazones
function createHeartExplosion(element) {
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💖';
        heart.style.cssText = `
            position: absolute;
            font-size: 1.5rem;
            pointer-events: none;
            animation: floatUp 2s ease-out forwards;
        `;
        heart.style.left = element.offsetLeft + Math.random() * element.offsetWidth + 'px';
        heart.style.top = element.offsetTop + Math.random() * element.offsetHeight + 'px';
        
        element.parentElement.appendChild(heart);
        
        setTimeout(() => heart.remove(), 2000);
    }
}

// Función para crear enjambre de mariposas
function createButterflySwarm(element) {
    for (let i = 0; i < 6; i++) {
        const butterfly = document.createElement('div');
        butterfly.textContent = '🦋';
        butterfly.style.cssText = `
            position: absolute;
            font-size: 1.2rem;
            pointer-events: none;
            animation: magicButterfly 3s ease-in-out infinite;
            animation-delay: ${i * 0.3}s;
        `;
        butterfly.style.left = element.offsetLeft + Math.random() * element.offsetWidth + 'px';
        butterfly.style.top = element.offsetTop + Math.random() * element.offsetHeight + 'px';
        
        element.parentElement.appendChild(butterfly);
        
        setTimeout(() => butterfly.remove(), 3000);
    }
}

// Función para crear lluvia de estrellas
function createStarShower(element) {
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.textContent = '⭐';
        star.style.cssText = `
            position: absolute;
            font-size: 1.3rem;
            pointer-events: none;
            animation: starSpecial 2s ease-in-out infinite;
            animation-delay: ${i * 0.2}s;
        `;
        star.style.left = element.offsetLeft + Math.random() * element.offsetWidth + 'px';
        star.style.top = element.offsetTop + Math.random() * element.offsetHeight + 'px';
        
        element.parentElement.appendChild(star);
        
        setTimeout(() => star.remove(), 2000);
    }
}

// Función para crear rayos de sol
function createSunRays(element) {
    for (let i = 0; i < 6; i++) {
        const ray = document.createElement('div');
        ray.textContent = '☀️';
        ray.style.cssText = `
            position: absolute;
            font-size: 1.4rem;
            pointer-events: none;
            animation: brightSun 2s ease-in-out infinite;
            animation-delay: ${i * 0.3}s;
        `;
        ray.style.left = element.offsetLeft + Math.random() * element.offsetWidth + 'px';
        ray.style.top = element.offsetTop + Math.random() * element.offsetHeight + 'px';
        
        element.parentElement.appendChild(ray);
        
        setTimeout(() => ray.remove(), 2000);
    }
}

// Función para crear rayos de luna
function createMoonBeams(element) {
    for (let i = 0; i < 4; i++) {
        const beam = document.createElement('div');
        beam.textContent = '🌙';
        beam.style.cssText = `
            position: absolute;
            font-size: 1.3rem;
            pointer-events: none;
            animation: mysticMoon 2.5s ease-in-out infinite;
            animation-delay: ${i * 0.4}s;
        `;
        beam.style.left = element.offsetLeft + Math.random() * element.offsetWidth + 'px';
        beam.style.top = element.offsetTop + Math.random() * element.offsetHeight + 'px';
        
        element.parentElement.appendChild(beam);
        
        setTimeout(() => beam.remove(), 2500);
    }
}

// Función para crear explosión mágica
function createMagicExplosion(element) {
    for (let i = 0; i < 10; i++) {
        const magic = document.createElement('div');
        magic.textContent = '✨';
        magic.style.cssText = `
            position: absolute;
            font-size: 1.1rem;
            pointer-events: none;
            animation: sparkle 1.5s ease-in-out infinite;
            animation-delay: ${i * 0.1}s;
        `;
        magic.style.left = element.offsetLeft + Math.random() * element.offsetWidth + 'px';
        magic.style.top = element.offsetTop + Math.random() * element.offsetHeight + 'px';
        
        element.parentElement.appendChild(magic);
        
        setTimeout(() => magic.remove(), 1500);
    }
}

// ===== NUEVAS FUNCIONES PARA NIVEL 3 MEJORADO =====

// Función para iniciar el temporizador del Nivel 3
function startFlowerTimer() {
    const timerElement = document.getElementById('flower-timer');
    if (!timerElement) return;
    
    const startTime = gameState.levelData[3].startTime;
    
    const updateTimer = () => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (gameState.levelData[3].flowersCaught >= gameState.levelData[3].target) {
            return; // Juego terminado
        }
        
        requestAnimationFrame(updateTimer);
    };
    
    updateTimer();
}

// Función para crear indicadores de juego
function createGameIndicators(container) {
    // Indicador de combo
    const comboIndicator = document.createElement('div');
    comboIndicator.id = 'combo-indicator';
    comboIndicator.className = 'combo-indicator';
    comboIndicator.textContent = 'Combo: 0';
    container.appendChild(comboIndicator);
    
    // Indicador de power-ups
    const powerUpIndicator = document.createElement('div');
    powerUpIndicator.id = 'power-up-indicator';
    powerUpIndicator.className = 'power-up-indicator';
    powerUpIndicator.textContent = 'Power-ups: 0';
    container.appendChild(powerUpIndicator);
}

// Función para crear fondo del juego de cazar flores
function createFlowerHuntBackground(container) {
    // Crear partículas flotantes
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'flower-particle-bg';
        particle.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
        `;
        container.appendChild(particle);
    }
}

// Función para generar flores mejorada
function startFlowerGeneration() {
    const playArea = document.getElementById('flower-hunt-area');
    if (!playArea) return;
    
    // Definir tipos de flores
    const flowerTypes = {
        normal: [
            { emoji: '🌻', name: 'Girasol', points: 10, rarity: 'normal', movement: 'flying' },
            { emoji: '🌼', name: 'Margarita', points: 10, rarity: 'normal', movement: 'bouncing' },
            { emoji: '🌸', name: 'Cerezo', points: 10, rarity: 'normal', movement: 'flying' },
            { emoji: '🌺', name: 'Hibisco', points: 10, rarity: 'normal', movement: 'bouncing' },
            { emoji: '🌷', name: 'Tulipán', points: 10, rarity: 'normal', movement: 'flying' },
            { emoji: '🌹', name: 'Rosa', points: 10, rarity: 'normal', movement: 'bouncing' }
        ],
        special: [
            { emoji: '💖', name: 'Corazón', points: 25, rarity: 'special', movement: 'pulsing', effect: 'heart' },
            { emoji: '🦋', name: 'Mariposa', points: 25, rarity: 'special', movement: 'circle', effect: 'butterfly' },
            { emoji: '⭐', name: 'Estrella', points: 25, rarity: 'special', movement: 'glowing', effect: 'star' },
            { emoji: '☀️', name: 'Sol', points: 25, rarity: 'special', movement: 'spiral', effect: 'sun' },
            { emoji: '🌙', name: 'Luna', points: 25, rarity: 'special', movement: 'blink', effect: 'moon' },
            { emoji: '✨', name: 'Magia', points: 25, rarity: 'special', movement: 'zigzag', effect: 'magic' },
            { emoji: '💕', name: 'Corazones', points: 25, rarity: 'special', movement: 'bouncing', effect: 'hearts' },
            { emoji: '🌺', name: 'Hibisco', points: 25, rarity: 'special', movement: 'flying', effect: 'hibiscus' },
            { emoji: '🌻', name: 'Girasol', points: 25, rarity: 'special', movement: 'spiral', effect: 'sunflower' },
            { emoji: '🌷', name: 'Tulipán', points: 25, rarity: 'special', movement: 'bouncing', effect: 'tulip' }
        ],
        rare: [
            { emoji: '🌈', name: 'Arcoíris', points: 50, rarity: 'rare', movement: 'spiral', effect: 'rainbow' },
            { emoji: '💎', name: 'Diamante', points: 50, rarity: 'rare', movement: 'glowing', effect: 'diamond' },
            { emoji: '👑', name: 'Corona', points: 50, rarity: 'rare', movement: 'pulsing', effect: 'crown' },
            { emoji: '🌟', name: 'Estrella Brillante', points: 50, rarity: 'rare', movement: 'circle', effect: 'star' },
            { emoji: '💫', name: 'Cometa', points: 50, rarity: 'rare', movement: 'fast', effect: 'comet' },
            { emoji: '🌠', name: 'Meteoro', points: 50, rarity: 'rare', movement: 'fast', effect: 'meteor' },
            { emoji: '🎨', name: 'Paleta', points: 50, rarity: 'rare', movement: 'spiral', effect: 'palette' },
            { emoji: '🎭', name: 'Máscara', points: 50, rarity: 'rare', movement: 'blink', effect: 'mask' },
            { emoji: '🎪', name: 'Circo', points: 50, rarity: 'rare', movement: 'bouncing', effect: 'circus' }
        ],
        legendary: [
            { emoji: '🎆', name: 'Fuegos Artificiales', points: 100, rarity: 'legendary', movement: 'explosion', effect: 'fireworks' },
            { emoji: '🎇', name: 'Chispa', points: 100, rarity: 'legendary', movement: 'spiral', effect: 'sparkle' },
            { emoji: '💝', name: 'Regalo', points: 100, rarity: 'legendary', movement: 'bouncing', effect: 'gift' },
            { emoji: '🎊', name: 'Confeti', points: 100, rarity: 'legendary', movement: 'explosion', effect: 'confetti' },
            { emoji: '🎉', name: 'Celebración', points: 100, rarity: 'legendary', movement: 'spiral', effect: 'celebration' },
            { emoji: '🏆', name: 'Trofeo', points: 100, rarity: 'legendary', movement: 'glowing', effect: 'trophy' },
            { emoji: '🎁', name: 'Caja Regalo', points: 100, rarity: 'legendary', movement: 'bouncing', effect: 'giftbox' }
        ]
    };
    
    // Sistema de dificultad progresiva
    const difficultyLevels = [
        { flowers: 20, speed: 1000, name: 'Fácil', multiplier: 1 },
        { flowers: 30, speed: 800, name: 'Medio', multiplier: 1.5 },
        { flowers: 40, speed: 600, name: 'Difícil', multiplier: 2 },
        { flowers: 50, speed: 400, name: 'Experto', multiplier: 3 },
        { flowers: 60, speed: 300, name: 'Maestro', multiplier: 5 }
    ];
    
    const currentDifficulty = difficultyLevels[Math.min(Math.floor(gameState.levelData[3].flowersCaught / 8), 4)];
    const targetFlowers = currentDifficulty.flowers;
    let flowersGenerated = 0;
    
    const generateFlower = () => {
        // Las flores aparecen ILIMITADAMENTE, solo se detienen si el nivel está completado
        if (gameState.levelData[3].flowersCaught >= currentDifficulty.flowers) {
            // Aún generar flores pero con menor frecuencia
            if (Math.random() < 0.3) { // 30% de probabilidad de seguir generando
                setTimeout(generateFlower, 2000 + Math.random() * 3000);
            }
            return;
        }
        
        // Seleccionar tipo de flor basado en probabilidad MEJORADA
        let selectedType;
        const random = Math.random();
        
        if (random < 0.5) {
            selectedType = 'normal';
        } else if (random < 0.75) {
            selectedType = 'special';
        } else if (random < 0.9) {
            selectedType = 'rare';
        } else {
            selectedType = 'legendary';
        }
        
        const flowerType = flowerTypes[selectedType][Math.floor(Math.random() * flowerTypes[selectedType].length)];
        
        // Crear flor
        const flower = document.createElement('div');
        flower.className = `flower-hunt ${flowerType.rarity}-flower flower-${flowerType.movement}`;
        flower.textContent = flowerType.emoji;
        flower.dataset.flowerType = flowerType.emoji;
        flower.dataset.points = flowerType.points;
        flower.dataset.rarity = flowerType.rarity;
        flower.dataset.effect = flowerType.effect || 'normal';
        
        // Posición aleatoria
        const rect = playArea.getBoundingClientRect();
        flower.style.cssText = `
            position: absolute;
            left: ${Math.random() * (rect.width - 60)}px;
            top: ${Math.random() * (rect.height - 60)}px;
            font-size: ${2 + Math.random() * 1.5}rem;
            cursor: pointer;
            z-index: 10;
            transition: all 0.3s ease;
            transform: scale(1);
        `;
        
        // Efectos especiales según el tipo
        if (flowerType.effect) {
            applyFlowerEffect(flower, flowerType.effect);
        }
        
        // Evento de clic
        flower.addEventListener('click', handleFlowerCatch);
        
        // Efecto de hover moderado
        flower.addEventListener('mouseenter', () => {
            if (!flower.classList.contains('flower-caught')) {
                flower.style.transform = 'scale(1.2)';
            }
        });
        
        flower.addEventListener('mouseleave', () => {
            if (!flower.classList.contains('flower-caught')) {
                flower.style.transform = 'scale(1)';
            }
        });
        
        // Movimiento aleatorio moderado
        const moveFlower = () => {
            if (!flower.classList.contains('flower-caught') && flower.parentNode) {
                const rect = playArea.getBoundingClientRect();
                const newX = Math.random() * (rect.width - 60);
                const newY = Math.random() * (rect.height - 60);
                flower.style.left = `${newX}px`;
                flower.style.top = `${newY}px`;
                
                // Continuar moviendo cada 2-4 segundos (aleatorio)
                setTimeout(moveFlower, 2000 + Math.random() * 2000);
            }
        };
        
        // Iniciar movimiento después de un delay aleatorio
        setTimeout(moveFlower, 2000 + Math.random() * 3000);
        
        playArea.appendChild(flower);
        flowersGenerated++;
        
        // Tiempo de vida de la flor (moderado y aleatorio)
        const lifeTime = 2000 + Math.random() * 3000; // 2-5 segundos
        setTimeout(() => {
            if (flower.parentNode && !flower.classList.contains('flower-caught')) {
                flower.classList.add('flower-fading');
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, 2000);
            }
        }, lifeTime);
        
        // Generar flores ILIMITADAS de forma aleatoria (sin límite)
        // Tiempo aleatorio entre 0.5 y 2 segundos
        const randomDelay = 500 + Math.random() * 1500;
        setTimeout(generateFlower, randomDelay);
        
        // Generar flores adicionales aleatoriamente
        if (Math.random() < 0.4) { // 40% de probabilidad de flor extra
            setTimeout(generateFlower, randomDelay + Math.random() * 500);
        }
        
        // Generar flores adicionales aleatoriamente
        if (Math.random() < 0.2) { // 20% de probabilidad de flor extra
            setTimeout(generateFlower, randomDelay + Math.random() * 300);
        }
        
        // Generar flores adicionales aleatoriamente
        if (Math.random() < 0.1) { // 10% de probabilidad de flor extra
            setTimeout(generateFlower, randomDelay + Math.random() * 200);
        }
        
        // Generar flores adicionales aleatoriamente
        if (Math.random() < 0.05) { // 5% de probabilidad de flor extra
            setTimeout(generateFlower, randomDelay + Math.random() * 100);
        }
    };
    
    // Iniciar generación
    generateFlower();
}

// Función para aplicar efectos especiales a las flores
function applyFlowerEffect(flower, effect) {
    switch(effect) {
        case 'heart':
            flower.style.color = '#FF69B4';
            break;
        case 'butterfly':
            flower.style.color = '#9370DB';
            break;
        case 'star':
            flower.style.color = '#FFD700';
            break;
        case 'sun':
            flower.style.color = '#FFA500';
            break;
        case 'moon':
            flower.style.color = '#C0C0C0';
            break;
        case 'magic':
            flower.style.color = '#FF69B4';
            break;
        case 'rainbow':
            flower.style.background = 'linear-gradient(45deg, #FF0000, #FF7F00, #FFFF00, #00FF00, #0000FF, #4B0082, #9400D3)';
            flower.style.webkitBackgroundClip = 'text';
            flower.style.webkitTextFillColor = 'transparent';
            break;
        case 'diamond':
            flower.style.color = '#00BFFF';
            break;
        case 'crown':
            flower.style.color = '#FFD700';
            break;
        case 'comet':
            flower.style.color = '#FF69B4';
            break;
        case 'fireworks':
            flower.style.color = '#FF4500';
            break;
        case 'sparkle':
            flower.style.color = '#FFD700';
            break;
        case 'gift':
            flower.style.color = '#32CD32';
            break;
        case 'hearts':
            flower.style.color = '#FF69B4';
            break;
        case 'hibiscus':
            flower.style.color = '#FF6347';
            break;
        case 'sunflower':
            flower.style.color = '#FFD700';
            break;
        case 'tulip':
            flower.style.color = '#DA70D6';
            break;
        case 'meteor':
            flower.style.color = '#FF4500';
            break;
        case 'palette':
            flower.style.background = 'linear-gradient(45deg, #FF0000, #00FF00, #0000FF, #FFFF00)';
            flower.style.webkitBackgroundClip = 'text';
            flower.style.webkitTextFillColor = 'transparent';
            break;
        case 'mask':
            flower.style.color = '#8A2BE2';
            break;
        case 'circus':
            flower.style.color = '#FF1493';
            break;
        case 'confetti':
            flower.style.color = '#FFD700';
            break;
        case 'celebration':
            flower.style.color = '#FF69B4';
            break;
        case 'trophy':
            flower.style.color = '#FFD700';
            break;
        case 'giftbox':
            flower.style.color = '#32CD32';
            break;
    }
}

// Función para manejar la captura de flores mejorada
function handleFlowerCatch(event) {
    const flower = event.target;
    const flowerType = flower.dataset.flowerType;
    const points = parseInt(flower.dataset.points);
    const rarity = flower.dataset.rarity;
    const effect = flower.dataset.effect;
    
    // Marcar como capturada
    flower.classList.add('flower-caught');
    flower.style.pointerEvents = 'none';
    
    // Calcular puntos con combo
    const comboMultiplier = Math.min(gameState.levelData[3].combo + 1, 10);
    const totalPoints = points * comboMultiplier;
    
    gameState.levelData[3].flowersCaught++;
    gameState.levelData[3].score += totalPoints;
    gameState.levelData[3].combo++;
    
    // Actualizar estadísticas
    updateStatistics(3, 'flowerCaught');
    
    // Efectos espectaculares según el tipo
    createFlowerCatchEffects(flower, flowerType, totalPoints, rarity, effect);
    
    // Actualizar contadores
    updateFlowerCounters();
    
    // Mostrar mensaje romántico
    const messageIndex = Math.min(gameState.levelData[3].flowersCaught - 1, romanticMessages[3].length - 1);
    showRomanticMessage(3, messageIndex);
    
    // Verificar si se completó el nivel
    updateLevelProgress();
    checkLevelComplete(3);
    
    // Remover flor después de efectos
    setTimeout(() => {
        if (flower.parentNode) {
            flower.remove();
        }
    }, 800);
}

// Función para crear efectos de captura espectaculares
function createFlowerCatchEffects(flower, flowerType, points, rarity, effect) {
    // Efecto de explosión
    flower.style.animation = 'flowerCaughtSpectacular 0.8s ease-out forwards';
    
    // Efectos especiales según la rareza
    switch(rarity) {
        case 'normal':
            createNormalFlowerEffects(flower, points);
            break;
        case 'special':
            createSpecialFlowerEffects(flower, points, effect);
            break;
        case 'rare':
            createRareFlowerEffects(flower, points, effect);
            break;
        case 'legendary':
            createLegendaryFlowerEffects(flower, points, effect);
            break;
    }
    
    // Mostrar popup de puntos
    showFlowerScorePopup(flower, points);
    
    // Efectos de partículas
    createMagicParticles(flower, 15);
}

// Función para efectos de flores normales
function createNormalFlowerEffects(flower, points) {
    // Efecto de partículas simples
    createMagicParticles(flower, 8);
}

// Función para efectos de flores especiales
function createSpecialFlowerEffects(flower, points, effect) {
    // Efectos específicos según el tipo
    switch(effect) {
        case 'heart':
            createHeartExplosion(flower);
            break;
        case 'butterfly':
            createButterflySwarm(flower);
            break;
        case 'star':
            createStarShower(flower);
            break;
        case 'sun':
            createSunRays(flower);
            break;
        case 'moon':
            createMoonBeams(flower);
            break;
        case 'magic':
            createMagicExplosion(flower);
            break;
    }
    
    // Efectos de partículas
    createMagicParticles(flower, 12);
}

// Función para efectos de flores raras
function createRareFlowerEffects(flower, points, effect) {
    // Efectos especiales para flores raras
    createMagicParticles(flower, 20);
    createSparkleBurst(flower);
    
    // Efecto de combo visual
    flower.classList.add('flower-combo');
}

// Función para efectos de flores legendarias
function createLegendaryFlowerEffects(flower, points, effect) {
    // Efectos espectaculares para flores legendarias
    createMagicParticles(flower, 30);
    createSparkleBurst(flower);
    createHeartExplosion(flower);
    createStarShower(flower);
    
    // Efecto de combo visual
    flower.classList.add('flower-combo');
    
    // Efecto de explosión especial
    setTimeout(() => {
        createFlowerExplosion(flower);
    }, 400);
}

// Función para mostrar popup de puntuación
function showFlowerScorePopup(flower, points) {
    const popup = document.createElement('div');
    popup.className = 'score-popup-flower';
    popup.textContent = `+${points}`;
    popup.style.left = flower.offsetLeft + 'px';
    popup.style.top = flower.offsetTop + 'px';
    
    flower.parentElement.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 2000);
}

// Función para actualizar contadores
function updateFlowerCounters() {
    const counter = document.getElementById('flower-counter');
    const scoreElement = document.getElementById('flower-score');
    const comboElement = document.getElementById('flower-combo');
    const progressFill = document.getElementById('flower-progress-fill');
    
    if (counter) {
        const targetFlowers = gameState.levelData[3].target;
        counter.textContent = `🌻 Flores atrapadas: ${gameState.levelData[3].flowersCaught}/${targetFlowers}`;
        
        // Efecto de combo
        if (gameState.levelData[3].combo > 1) {
            counter.classList.add('flower-combo');
            setTimeout(() => counter.classList.remove('flower-combo'), 1000);
        }
    }
    
    if (scoreElement) {
        scoreElement.textContent = gameState.levelData[3].score;
    }
    
    if (comboElement) {
        comboElement.textContent = gameState.levelData[3].combo;
    }
    
    if (progressFill) {
        const progressPercentage = (gameState.levelData[3].flowersCaught / gameState.levelData[3].target) * 100;
        progressFill.style.width = `${progressPercentage}%`;
    }
}

// Función para crear explosión de flores
function createFlowerExplosion(flower) {
    const rect = flower.getBoundingClientRect();
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.textContent = flower.textContent;
        particle.style.cssText = `
            position: absolute;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1.5rem;
            pointer-events: none;
            animation: flowerExplosion 1s ease-out forwards;
            transform: translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px);
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 1000);
    }
}

// ===== FUNCIONES DE TRANSICIÓN ENTRE NIVELES =====

function showLevelTransition(completedLevel) {
    // Crear pantalla de transición
    const transitionScreen = document.createElement('div');
    transitionScreen.className = 'transition-screen';
    transitionScreen.id = 'transition-screen';
    
    // Contenido de la transición
    const transitionContent = document.createElement('div');
    transitionContent.className = 'transition-content';
    
    // Título de la transición
    const title = document.createElement('div');
    title.className = 'transition-title';
    title.textContent = `¡Nivel ${completedLevel} Completado!`;
    
    // Subtítulo
    const subtitle = document.createElement('div');
    subtitle.className = 'transition-subtitle';
    subtitle.textContent = getTransitionMessage(completedLevel);
    
    // Barra de progreso
    const progressContainer = document.createElement('div');
    progressContainer.className = 'transition-progress';
    
    const progressFill = document.createElement('div');
    progressFill.className = 'transition-progress-fill';
    
    const progressShine = document.createElement('div');
    progressShine.className = 'transition-progress-shine';
    
    progressFill.appendChild(progressShine);
    progressContainer.appendChild(progressFill);
    
    // Contador de progreso
    const progressText = document.createElement('div');
    progressText.style.cssText = `
        color: white;
        font-size: 1.2rem;
        font-weight: bold;
        margin-top: 15px;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    `;
    progressText.textContent = `Progreso: ${gameState.completedLevels.length}/4 niveles`;
    
    // Botón de continuar
    const continueButton = document.createElement('button');
    continueButton.className = 'button';
    continueButton.textContent = 'Continuar';
    continueButton.style.cssText = `
        margin-top: 30px;
        padding: 15px 30px;
        font-size: 1.2rem;
        background: linear-gradient(45deg, #FFD700, #FF69B4);
        border: none;
        border-radius: 25px;
        color: white;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
    `;
    
    continueButton.addEventListener('click', () => {
        hideLevelTransition();
    });
    
    // Agregar elementos
    transitionContent.appendChild(title);
    transitionContent.appendChild(subtitle);
    transitionContent.appendChild(progressContainer);
    transitionContent.appendChild(progressText);
    transitionContent.appendChild(continueButton);
    
    transitionScreen.appendChild(transitionContent);
    document.body.appendChild(transitionScreen);
    
    // Mostrar pantalla de transición
    setTimeout(() => {
        transitionScreen.classList.add('show');
    }, 100);
    
    // Animar barra de progreso
    setTimeout(() => {
        progressFill.style.width = '100%';
    }, 500);
    
    // Crear efectos visuales
    createTransitionEffects(transitionScreen, completedLevel);
    
    // Auto-continuar después de 5 segundos
    setTimeout(() => {
        if (document.getElementById('transition-screen')) {
            hideLevelTransition();
        }
    }, 5000);
}

function hideLevelTransition() {
    const transitionScreen = document.getElementById('transition-screen');
    if (transitionScreen) {
        transitionScreen.classList.remove('show');
        setTimeout(() => {
            if (transitionScreen.parentNode) {
                transitionScreen.remove();
            }
        }, 500);
    }
    
    // Mostrar pantalla de nivel completado
    showLevelCompleteScreen();
}

function getTransitionMessage(level) {
    const messages = {
        1: "¡Has plantado las semillas del amor en este Día de las Flores Amarillas! 🌱💛",
        2: "¡Tu memoria del corazón florece como las flores amarillas! 🧠🌻",
        3: "¡Eres una cazadora de flores amarillas experta! 🎯🌼",
        4: "¡Has creado el jardín más hermoso para nuestro Día especial! 🏆🌻"
    };
    return messages[level] || "¡Increíble trabajo en este Día de las Flores Amarillas! ✨🌻";
}

function createTransitionEffects(container, level) {
    // Crear partículas de fondo
    for (let i = 0; i < 20; i++) {
        createTransitionParticle(container);
    }
    
    // Crear efectos específicos del nivel
    switch (level) {
        case 1:
            createFlowerTransitionEffects(container);
            break;
        case 2:
            createMemoryTransitionEffects(container);
            break;
        case 3:
            createHuntTransitionEffects(container);
            break;
        case 4:
            createDecorationTransitionEffects(container);
            break;
    }
    
    // Crear ondas de transición
    createTransitionWaves(container);
}

function createTransitionParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'transition-particle';
    particle.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation-delay: ${Math.random() * 2}s;
    `;
    container.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
        }
    }, 2000);
}

function createFlowerTransitionEffects(container) {
    const flowers = ['🌻', '🌼', '🌸', '🌺', '🌷', '🌹'];
    
    for (let i = 0; i < 8; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower-explosion-transition';
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 1.5}s;
        `;
        container.appendChild(flower);
        
        setTimeout(() => {
            if (flower.parentNode) {
                flower.remove();
            }
        }, 1500);
    }
}

function createMemoryTransitionEffects(container) {
    const symbols = ['💖', '🦋', '⭐', '☀️', '🌙', '✨'];
    
    for (let i = 0; i < 6; i++) {
        const symbol = document.createElement('div');
        symbol.className = 'transition-star';
        symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        symbol.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 1.5}s;
        `;
        container.appendChild(symbol);
        
        setTimeout(() => {
            if (symbol.parentNode) {
                symbol.remove();
            }
        }, 1500);
    }
}

function createHuntTransitionEffects(container) {
    const elements = ['💖', '🦋', '⭐', '🌈', '💎', '👑'];
    
    for (let i = 0; i < 10; i++) {
        const element = document.createElement('div');
        element.className = 'transition-heart';
        element.textContent = elements[Math.floor(Math.random() * elements.length)];
        element.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 1.5}s;
        `;
        container.appendChild(element);
        
        setTimeout(() => {
            if (element.parentNode) {
                element.remove();
            }
        }, 1500);
    }
}

function createDecorationTransitionEffects(container) {
    const decorations = ['🎆', '🎇', '💝', '🎊', '🎉', '🏆'];
    
    for (let i = 0; i < 12; i++) {
        const decoration = document.createElement('div');
        decoration.className = 'transition-fireworks';
        decoration.textContent = decorations[Math.floor(Math.random() * decorations.length)];
        decoration.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 1.5}s;
        `;
        container.appendChild(decoration);
        
        setTimeout(() => {
            if (decoration.parentNode) {
                decoration.remove();
            }
        }, 1500);
    }
}

function createTransitionWaves(container) {
    for (let i = 0; i < 3; i++) {
        const wave = document.createElement('div');
        wave.className = 'transition-wave';
        wave.style.cssText = `
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation-delay: ${i * 0.5}s;
        `;
        container.appendChild(wave);
        
        setTimeout(() => {
            if (wave.parentNode) {
                wave.remove();
            }
        }, 2000);
    }
}

// ===== PANTALLA DE FINALIZACIÓN DEL JUEGO COMPLETO =====

function showGameCompleteScreen() {
    // Ocultar pantalla de juego
    const gameScreen = document.getElementById('game-screen');
    if (gameScreen) {
        gameScreen.style.display = 'none';
    }
    
    // Crear pantalla de finalización completa
    const completeScreen = document.createElement('div');
    completeScreen.className = 'game-complete-screen';
    completeScreen.id = 'game-complete-screen';
    
    // Contenido principal
    const content = document.createElement('div');
    content.className = 'game-complete-content';
    
    // Flores decorativas del título
    const titleFlowers = document.createElement('div');
    titleFlowers.className = 'game-complete-title-flowers';
    titleFlowers.textContent = '🌻🌻🌻';
    
    // Título principal
    const title = document.createElement('div');
    title.className = 'game-complete-title';
    title.textContent = '¡Feliz Día de las Flores Amarillas!';
    
    // Mensaje romántico
    const message = document.createElement('div');
    message.className = 'game-complete-message';
    
    const messageText = document.createElement('div');
    messageText.className = 'game-complete-message-text';
    messageText.innerHTML = `
        En este Día de las Flores Amarillas,<br>
        cada flor que plantaste, cada memoria que creaste,<br>
        cada momento que compartimos... todo<br>
        es una muestra de mi amor infinito por ti. 💛
    `;
    
    const messageEmoji = document.createElement('div');
    messageEmoji.className = 'game-complete-message-emoji';
    messageEmoji.textContent = '🌻💛🌻';
    
    message.appendChild(messageText);
    message.appendChild(messageEmoji);
    
    // Estadísticas finales
    const stats = createFinalStats();
    
    // Flores decorativas
    const flowers = document.createElement('div');
    flowers.className = 'game-complete-flowers';
    flowers.innerHTML = '🌻🌼🌻🌼🌻';
    
    // Botones de acción
    const buttons = createFinalButtons();
    
    // Agregar elementos
    content.appendChild(titleFlowers);
    content.appendChild(title);
    content.appendChild(message);
    content.appendChild(flowers);
    content.appendChild(buttons);
    
    completeScreen.appendChild(content);
    document.body.appendChild(completeScreen);
    
    // Mostrar pantalla
    setTimeout(() => {
        completeScreen.classList.add('show');
    }, 100);
    
    // Crear efectos espectaculares
    createSpectacularFinalEffects();
    
    // Guardar progreso final
    saveGameProgress();
}

function createFinalStats() {
    const stats = document.createElement('div');
    stats.className = 'game-complete-stats';
    
    const statsTitle = document.createElement('div');
    statsTitle.className = 'stats-title';
    statsTitle.textContent = '📊 Tus Estadísticas Finales';
    
    const statsGrid = document.createElement('div');
    statsGrid.className = 'stats-grid';
    
    // Calcular estadísticas totales
    const totalFlowers = gameState.statistics.flowersPlanted + gameState.statistics.flowersCaught;
    const totalScore = gameState.statistics.totalScore;
    const totalTime = Math.floor((Date.now() - gameState.statistics.startTime) / 1000);
    const totalAttempts = gameState.statistics.totalAttempts;
    const achievements = gameState.achievements.length;
    
    const statsData = [
        { label: '🌻 Flores Totales', value: totalFlowers },
        { label: '⭐ Puntuación Total', value: totalScore.toLocaleString() },
        { label: '⏱️ Tiempo Jugado', value: formatTime(totalTime) },
        { label: '🎯 Intentos Totales', value: totalAttempts },
        { label: '🏆 Logros Desbloqueados', value: `${achievements}/10` },
        { label: '💕 Niveles Completados', value: '4/4' }
    ];
    
    statsData.forEach(stat => {
        const statItem = document.createElement('div');
        statItem.className = 'stat-item';
        
        const statLabel = document.createElement('div');
        statLabel.className = 'stat-label';
        statLabel.textContent = stat.label;
        
        const statValue = document.createElement('div');
        statValue.className = 'stat-value';
        statValue.textContent = stat.value;
        
        statItem.appendChild(statLabel);
        statItem.appendChild(statValue);
        statsGrid.appendChild(statItem);
    });
    
    stats.appendChild(statsTitle);
    stats.appendChild(statsGrid);
    
    return stats;
}

function createFinalButtons() {
    const buttons = document.createElement('div');
    buttons.className = 'game-complete-buttons';
    
    // Botón principal de jugar de nuevo
    const playAgainBtn = document.createElement('button');
    playAgainBtn.className = 'game-complete-button';
    playAgainBtn.textContent = 'Jugar de Nuevo';
    playAgainBtn.addEventListener('click', () => {
        hideGameCompleteScreen();
        resetGame();
        showWelcomeScreen();
    });
    
    buttons.appendChild(playAgainBtn);
    
    return buttons;
}

function hideGameCompleteScreen() {
    const completeScreen = document.getElementById('game-complete-screen');
    if (completeScreen) {
        completeScreen.classList.remove('show');
        setTimeout(() => {
            if (completeScreen.parentNode) {
                completeScreen.remove();
            }
        }, 1000);
    }
}

function createSpectacularFinalEffects() {
    // Crear flores amarillas cayendo
    createFallingYellowFlowers();
    
    // Crear explosión inicial de flores amarillas
    createYellowFlowerExplosion();
    
    // Crear partículas de fondo
    createFinalParticles();
    
    // Crear efectos de brillo
    createFinalGlowEffects();
    
    // Crear flores flotantes amarillas
    createFloatingYellowFlowers();
    
    // Crear efectos de viento
    createWindEffects();
}

function createFallingYellowFlowers() {
    // Solo flores amarillas
    const yellowFlowerTypes = ['🌻', '🌼'];
    const animationTypes = [
        'falling-flower', 'floating-flower', 'spinning-flower', 'glowing-flower',
        'pulsing-flower', 'dancing-flower', 'zigzag-flower', 'spiral-flower',
        'bouncing-flower', 'fading-flower', 'exploding-flower', 'magic-flower'
    ];
    
    // Crear flores amarillas cayendo continuamente
    const createFlower = () => {
        const flower = document.createElement('div');
        const flowerType = yellowFlowerTypes[Math.floor(Math.random() * yellowFlowerTypes.length)];
        const animationType = animationTypes[Math.floor(Math.random() * animationTypes.length)];
        
        flower.className = animationType;
        flower.textContent = flowerType;
        flower.style.cssText = `
            left: ${Math.random() * 100}%;
            top: -100px;
            animation-delay: ${Math.random() * 2}s;
            animation-duration: ${3 + Math.random() * 5}s;
            color: #FFA500;
            text-shadow: 2px 2px 4px rgba(255, 165, 0, 0.5);
        `;
        
        document.body.appendChild(flower);
        
        // Remover flor después de la animación
        setTimeout(() => {
            if (flower.parentNode) {
                flower.remove();
            }
        }, 8000);
    };
    
    // Crear flores cada 150-400ms (más frecuente)
    const flowerInterval = setInterval(() => {
        createFlower();
    }, 150 + Math.random() * 250);
    
    // Detener creación de flores después de 45 segundos
    setTimeout(() => {
        clearInterval(flowerInterval);
    }, 45000);
}

function createFinalParticles() {
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.className = 'final-particle';
        particle.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 3}s;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 3000);
    };
    
    // Crear partículas cada 100ms
    const particleInterval = setInterval(() => {
        createParticle();
    }, 100);
    
    // Detener creación de partículas después de 30 segundos
    setTimeout(() => {
        clearInterval(particleInterval);
    }, 30000);
}

function createFinalGlowEffects() {
    const createGlow = () => {
        const glow = document.createElement('div');
        glow.className = 'final-glow';
        glow.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        
        document.body.appendChild(glow);
        
        setTimeout(() => {
            if (glow.parentNode) {
                glow.remove();
            }
        }, 3000);
    };
    
    // Crear efectos de brillo cada 500ms
    const glowInterval = setInterval(() => {
        createGlow();
    }, 500);
    
    // Detener creación de brillos después de 30 segundos
    setTimeout(() => {
        clearInterval(glowInterval);
    }, 30000);
}

function createFloatingYellowFlowers() {
    const yellowFlowerTypes = ['🌻', '🌼'];
    
    const createFloatingFlower = () => {
        const flower = document.createElement('div');
        const flowerType = yellowFlowerTypes[Math.floor(Math.random() * yellowFlowerTypes.length)];
        
        flower.className = 'floating-flower';
        flower.textContent = flowerType;
        flower.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
            color: #FFA500;
            text-shadow: 2px 2px 4px rgba(255, 165, 0, 0.5);
        `;
        
        document.body.appendChild(flower);
        
        setTimeout(() => {
            if (flower.parentNode) {
                flower.remove();
            }
        }, 3000);
    };
    
    // Crear flores flotantes cada 300ms
    const floatingInterval = setInterval(() => {
        createFloatingFlower();
    }, 300);
    
    // Detener creación de flores flotantes después de 45 segundos
    setTimeout(() => {
        clearInterval(floatingInterval);
    }, 45000);
}

function createYellowFlowerExplosion() {
    // Crear explosión inicial de flores amarillas
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.textContent = Math.random() < 0.5 ? '🌻' : '🌼';
            flower.className = 'exploding-flower';
            flower.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                font-size: ${2 + Math.random() * 2}rem;
                color: #FFA500;
                text-shadow: 2px 2px 4px rgba(255, 165, 0, 0.5);
                z-index: 1000;
                pointer-events: none;
            `;
            
            document.body.appendChild(flower);
            
            setTimeout(() => {
                if (flower.parentNode) {
                    flower.remove();
                }
            }, 1000);
        }, i * 100);
    }
}

function createWindEffects() {
    const createWindParticle = () => {
        const particle = document.createElement('div');
        particle.className = 'wind-particle';
        particle.style.cssText = `
            left: -10px;
            top: ${Math.random() * 100}%;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 4000);
    };
    
    // Crear partículas de viento cada 200ms
    const windInterval = setInterval(() => {
        createWindParticle();
    }, 200);
    
    // Detener creación de viento después de 30 segundos
    setTimeout(() => {
        clearInterval(windInterval);
    }, 30000);
}

function shareGame() {
    const shareText = `🌻 ¡Feliz Día de las Flores Amarillas! 🌻\n\n` +
        `He completado el juego especial de flores amarillas plantando ${gameState.statistics.flowersPlanted} flores, ` +
        `atrapando ${gameState.statistics.flowersCaught} flores, ` +
        `y completando todos los niveles con ${gameState.statistics.totalScore} puntos! 💛\n\n` +
        `¡Cada flor representa mi amor infinito por ti! 🌻💕`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Juego de Flores Amarillas',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback para navegadores que no soportan Web Share API
        navigator.clipboard.writeText(shareText).then(() => {
            showRomanticMessage('Compartir', '¡Texto copiado al portapapeles! 💕');
        }).catch(() => {
            showRomanticMessage('Compartir', '¡Gracias por jugar! 💕');
        });
    }
}

function resetGame() {
    // Resetear estado del juego
    gameState.completedLevels = [];
    gameState.currentLevel = 1;
    gameState.statistics = {
        flowersPlanted: 0,
        pairsMatched: 0,
        flowersCaught: 0,
        decorationsPlaced: 0,
        totalTime: 0,
        totalAttempts: 0,
        totalScore: 0,
        startTime: Date.now()
    };
    gameState.achievements = [];
    
    // Resetear datos de niveles
    for (let i = 1; i <= 4; i++) {
        gameState.levelData[i] = {
            completed: false,
            score: 0,
            attempts: 0,
            time: 0
        };
    }
    
    // Guardar progreso reseteado
    saveGameProgress();
    
    showRomanticMessage('Reinicio', '¡Juego reiniciado! ¡A crear nuevas memorias! 🌸💕');
}
