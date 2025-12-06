document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. BASE DE DATOS DE PREGUNTAS (100 ITEMS)
    // ==========================================
    // REFERENCIA DE TAGS (t):
    // nm: Nombre Masculino  | nf: Nombre Femenino
    // gr: Grupos / Pares    | ci: Ciudad
    // lu: Lugar Geográfico  | nu: Número / Cantidad
    // sy: Objeto / Símbolo  | an: Animal
    // co: Color
    
    const fullQuestionPool = [
        { q: "¿Quiénes murieron al ofrecer fuego extraño?", a: "Nadab y Abiú (Lev 10:1-2)", t: 'gr' },
        { q: "¿Quién era el padre de Nadab y Abiú?", a: "Aarón (Ex 6:23)", t: 'nm' },
        { q: "¿En cuál arroyo mató Elías a los profetas de Baal?", a: "Cisón (1 Reyes 18:40)", t: 'lu' },
        { q: "¿Quién era el padre de Raquel?", a: "Labán (Gen 29:16)", t: 'nm' },
        { q: "Al morir Ananías, ¿cuánto tiempo pasó para que muriera Safira?", a: "3 horas (Hechos 5:7)", t: 'nu' },
        { q: "¿Quién fue el padre de Samuel?", a: "Elcana (1 Sam 1:1)", t: 'nm' },
        { q: "Dime dos de los animales más sabios de la tierra", a: "Hormiga, conejo (Prov 30:24)", t: 'an' },
        { q: "¿Quién le dijo a Pablo que las muchas letras lo habían vuelto loco?", a: "Festo (Hechos 26:24)", t: 'nm' },
        { q: "¿Con cuántas yuntas de bueyes araba Eliseo cuando fue llamado por Elías?", a: "12 (1 Reyes 19:19)", t: 'nu' },
        { q: "¿Quién vendió su primogenitura por un plato de comida?", a: "Esaú (Gen 25:33)", t: 'nm' },
        { q: "¿Qué animal vio Abram trabado por los cuernos?", a: "Carnero (Gen 22:13)", t: 'an' },
        { q: "¿Qué comida era la que recibió Esaú?", a: "Guisado de lentejas (Gen 25:34)", t: 'sy' },
        { q: "¿En qué monte vio Moisés una zarza ardiendo?", a: "Horeb / Sinaí (Ex 3:1)", t: 'lu' },
        { q: "¿Quién fue alimentado por medio de aves que le traían carne?", a: "Elías (1 Reyes 17:6)", t: 'nm' },
        { q: "¿De dónde tomó David las piedras para ir contra Goliat?", a: "Del arroyo (1 Sam 17:40)", t: 'lu' },
        { q: "¿Quién fue el padre de Jersón y Eliezer?", a: "Moisés (Ex 18:3-4)", t: 'nm' },
        { q: "¿De qué era la carne con la que se alimentó el pueblo de Israel en el desierto?", a: "Codornices (Ex 16:13)", t: 'an' },
        { q: "¿Cómo se llamaba el padre de Sansón?", a: "Manoa (Jueces 13:2)", t: 'nm' },
        { q: "¿El nombre de las mujeres de Jacob?", a: "Raquel, Lea, Bilha, Zilpa", t: 'gr' },
        { q: "¿Qué animales despedazaron a 42 muchachos?", a: "Osos (2 Reyes 2:24)", t: 'an' },
        { q: "¿Cuántas ventanas tenía el arca?", a: "Una (Gen 6:16)", t: 'nu' },
        { q: "¿Quién murió junto con sus enemigos al caerles un edificio encima?", a: "Sansón (Jueces 16:30)", t: 'nm' },
        { q: "¿En qué ciudad hubo alboroto en contra de Pablo, dirigido por los plateros?", a: "Éfeso (Hechos 19:23)", t: 'ci' },
        { q: "¿Quién quedó colgado de un árbol al enredarse su cabello?", a: "Absalón (2 Sam 18:9)", t: 'nm' },
        { q: "¿Dos personas que hayan sido apedreadas en el Nuevo Testamento?", a: "Esteban y Pablo", t: 'gr' },
        { q: "¿Desde qué monte vio Moisés la tierra prometida?", a: "Pizga / Nebo (Deut 34:1)", t: 'lu' },
        { q: "¿Cuántos animales limpios entraron en el arca?", a: "7 parejas (Gen 7:2)", t: 'nu' },
        { q: "¿Qué mujer fue resucitada por Pedro?", a: "Tabita / Dorcas (Hechos 9:40)", t: 'nf' },
        { q: "¿Qué enfermedad tenía Bartimeo?", a: "Ceguera (Marcos 10:46)", t: 'sy' },
        { q: "¿En qué monte hizo Elías descender fuego del cielo?", a: "Carmelo (1 Reyes 18:19)", t: 'lu' },
        { q: "¿Quién escribió Hechos?", a: "Lucas", t: 'nm' },
        { q: "¿Qué profeta fue arrojado a una cisterna de cieno?", a: "Jeremías (Jer 38:6)", t: 'nm' },
        { q: "¿Quiénes lamían las llagas de Lázaro?", a: "Perros (Lucas 16:21)", t: 'an' },
        { q: "¿A cuál nombre fue cambiado el de Ananías?", a: "Sadrac (Dan 1:7)", t: 'nm' },
        { q: "¿Cuántos son los profetas mayores?", a: "5 (Isaías a Daniel)", t: 'nu' },
        { q: "¿Quién vio un lienzo con animales que descendía del cielo?", a: "Pedro (Hechos 10:11)", t: 'nm' },
        { q: "¿Quién evangelizó al eunuco etíope?", a: "Felipe (Hechos 8:26)", t: 'nm' },
        { q: "¿Quién preparó una horca y le ahorcaron en ella?", a: "Amán (Ester 7:10)", t: 'nm' },
        { q: "¿Qué árbol hizo crecer Dios para hacer sombra a Jonás?", a: "Calabacera (Jonás 4:6)", t: 'sy' },
        { q: "¿En qué monte ofreció Abram a Isaac?", a: "Moriah (Gen 22:2)", t: 'lu' },
        { q: "¿En qué ciudad fue apedreado Pablo?", a: "Listra (Hechos 14:19)", t: 'ci' },
        { q: "¿Quién era la esposa de Nabal?", a: "Abigail (1 Sam 25:3)", t: 'nf' },
        { q: "¿Cuántas hijas llegó a tener Job?", a: "6 (Job 1:2/PDF)", t: 'nu' },
        { q: "¿A quiénes dijo Pablo que sabía vivir en abundancia y escasez?", a: "Filipenses (Fil 4:12)", t: 'gr' },
        { q: "¿Quiénes han ascendido vivos al cielo?", a: "Enoc y Elías", t: 'gr' },
        { q: "¿En qué monte fue dada la ley a Moisés?", a: "Sinaí (Ex 19)", t: 'lu' },
        { q: "¿De dónde era originario Abraham?", a: "Ur de los caldeos (Gen 11:31)", t: 'ci' },
        { q: "¿Cuánta gente estaba en el arca?", a: "8 personas (1 Pedro 3:20)", t: 'nu' },
        { q: "¿Quién instruyó a Pablo en la Ley?", a: "Gamaliel (Hechos 22:3)", t: 'nm' },
        { q: "¿A qué nombre le cambiaron a Gedeón?", a: "Jerobaal (Jueces 6:32)", t: 'nm' },
        { q: "¿Cuál era el oficio de Lucas?", a: "Médico (Col 4:14)", t: 'sy' },
        { q: "¿En qué monte murió Moisés?", a: "Nebo (Deut 34:1)", t: 'lu' },
        { q: "¿A quién le dijo Pablo que raíz de todos los males es el amor al dinero?", a: "Timoteo (1 Tim 6:10)", t: 'nm' },
        { q: "¿Quién vino a Jesús de noche?", a: "Nicodemo (Juan 3:2)", t: 'nm' },
        { q: "¿Quién fue el padre de Dina?", a: "Jacob (Gen 34:1)", t: 'nm' },
        { q: "¿Cómo se llamaba el joven que se durmió en una predicación de Pablo?", a: "Eutico (Hechos 20:9)", t: 'nm' },
        { q: "¿En dónde sucedió lo de Eutico?", a: "Troas (Hechos 20:6)", t: 'ci' },
        { q: "¿Cuántos años Jacob sirvió a Labán en total?", a: "14 años (Gen 31:41/PDF)", t: 'nu' },
        { q: "¿A qué rey le apareció una mano que escribía?", a: "Belsasar (Dan 5:5)", t: 'nm' },
        { q: "¿En qué ciudad encontró Pablo un altar al Dios no conocido?", a: "Atenas (Hechos 17:23)", t: 'ci' },
        { q: "¿Quién menciona la Biblia que fue vigoroso cazador?", a: "Nimrod (Gen 10:9)", t: 'nm' },
        { q: "¿En qué ciudad Sansón arrancó los pilares con sus puertas?", a: "Gaza (Jueces 16:3)", t: 'ci' },
        { q: "¿Quién peleó con Dios y venció?", a: "Jacob (Gen 32:28)", t: 'nm' },
        { q: "¿Qué color era el cordón que ató Rahab al muro?", a: "Grana / Rojo (Josué 2:18)", t: 'co' },
        { q: "¿Cuántos años vivió Matusalén?", a: "969 (Gen 5:27)", t: 'nu' },
        { q: "¿Qué oficio tenía Demetrio, de Éfeso?", a: "Platero (Hechos 19:24)", t: 'sy' },
        { q: "¿En qué monte ascendió Jesús al cielo?", a: "Los Olivos (Hechos 1:12)", t: 'lu' },
        { q: "¿Quién era la suegra de Rut?", a: "Noemí (Rut 1:4)", t: 'nf' },
        { q: "¿En dónde estaba Lázaro cuando murió?", a: "Betania (Juan 11:1)", t: 'ci' },
        { q: "¿Quién fue esposa de Asuero antes que Ester?", a: "Vasti (Ester 1:9)", t: 'nf' },
        { q: "¿Cuántos pisos tenía el arca de Noé?", a: "3 (Gen 6:16)", t: 'nu' },
        { q: "¿De qué animal muerto sacó Sansón un panal de miel?", a: "León (Jueces 14:8)", t: 'an' },
        { q: "¿A dónde quería huir Jonás?", a: "Tarsis (Jonás 1:3)", t: 'ci' },
        { q: "¿Quién era el suegro de Moisés?", a: "Jetro (Ex 3:1)", t: 'nm' },
        { q: "¿Qué color era el manto que los soldados pusieron a Jesús?", a: "Escarlata (Mat 27:28)", t: 'co' },
        { q: "¿Quiénes fueron los dos hijos de José?", a: "Efraín y Manasés (Gen 41:51)", t: 'gr' },
        { q: "¿Qué profeta vio un gran ejército de huesos secos?", a: "Ezequiel (Ez 37)", t: 'nm' },
        { q: "¿Quién fue la muchacha que no le abrió la puerta a Pedro?", a: "Rode (Hechos 12:13)", t: 'nf' },
        { q: "¿Quién le dijo a Pablo: Por poco me persuades a ser cristiano?", a: "Agripa (Hechos 26:28)", t: 'nm' },
        { q: "¿De qué iglesias dio ejemplo Pablo que ofrendaban más allá de sus fuerzas?", a: "Macedonia (2 Cor 8:1)", t: 'ci' },
        { q: "¿Cuál era el oficio de Priscila y Aquila?", a: "Hacedores de tiendas", t: 'sy' },
        { q: "¿En qué monte reposó el arca?", a: "Ararat (Gen 8:4)", t: 'lu' },
        { q: "¿A cuál nombre fue cambiado el de Azarías?", a: "Abed-Nego (Dan 1:7)", t: 'nm' },
        { q: "¿Quién era la esposa de Agripa?", a: "Berenice (Hechos 25:13)", t: 'nf' },
        { q: "¿En dónde era copero Nehemías?", a: "Susa (Neh 1:1)", t: 'ci' },
        { q: "¿A quién dijo Ester: Si perezco, que perezca?", a: "A Mardoqueo (Ester 4:16)", t: 'nm' },
        { q: "¿Cuántos ángeles llegaron a Sodoma?", a: "2 (Gen 19:1)", t: 'nu' },
        { q: "¿Cuántos son los libros poéticos?", a: "5 (Job a Cantares)", t: 'nu' },
        { q: "¿Quién comía langostas y miel silvestre?", a: "Juan el Bautista (Mat 3:4)", t: 'nm' },
        { q: "¿Qué animal dice la Biblia que tragó a Jonás?", a: "Un gran pez (Jonás 1:17)", t: 'an' },
        { q: "¿A quién le dijo Rut: No me ruegues que te deje...?", a: "A Noemí (Rut 1:16)", t: 'nf' },
        { q: "¿Qué profeta predijo que la ciencia sería aumentada?", a: "Daniel (Dan 12:4)", t: 'nm' },
        { q: "¿Quién resucitó al hijo de una mujer sunamita?", a: "Eliseo (2 Reyes 4:34)", t: 'nm' },
        { q: "¿En qué idiomas fue escrita la Biblia?", a: "Hebreo, Griego y Arameo", t: 'gr' },
        { q: "¿Cómo se llamaba al que Pedro le cortó una oreja?", a: "Malco (Juan 18:10)", t: 'nm' },
        { q: "¿En dónde llamaron a los discípulos cristianos por primera vez?", a: "Antioquía (Hechos 11:26)", t: 'ci' },
        { q: "¿Cómo se llamaban los amigos de Daniel?", a: "Sadrac, Mesac y Abed-nego", t: 'gr' },
        { q: "¿En qué ciudad nació Jesús?", a: "Belén (Mat 2:1)", t: 'ci' },
        { q: "¿Cuántos años tenía José cuando murió?", a: "110 (Gen 50:26)", t: 'nu' },
        { q: "¿En qué ciudad se convirtió Lidia al evangelio?", a: "Filipos (Hechos 16:14)", t: 'ci' }
    ];

    // ==========================================
    // 2. DISTRACTORES DE ALTA PRECISIÓN
    // ==========================================
    const externalDistractors = {
        // nm: Nombres Masculinos
        nm: [
            "Caleb", "Josué", "Mardoqueo", "Lázaro", "Judas Iscariote", "Tomás", "Saúl", "Jonatán", "Zaqueo", 
            "Herodes", "Poncio Pilato", "Silas", "Timoteo", "Tito", "Filemón", "Baruc", "Noé", "Abraham", "Isaac", 
            "José", "David", "Salomón", "Goliat", "Elí", "Ezequías", "Josías", "Manasés", "Nabucodonosor", 
            "Daniel", "Mesac", "Esdras", "Nehemías", "Isaías", "Oseas", "Joel", "Amós", "Abdías", "Jonás", 
            "Miqueas", "Nahúm", "Habacuc", "Sofonías", "Hageo", "Zacarías", "Malaquías", "Andrés", "Santiago", 
            "Bartolomé", "Mateo", "Tadeo", "Simón el Zelote", "Bernabé", "Marcos", "José de Arimatea", "Esteban", 
            "Cornelio", "Apolos", "Félix", "Gedeón", "Barac", "Jefte", "Booz", "Obed", "Isaí", "Urías", "Joab", 
            "Adonías", "Roboam", "Jeroboam", "Acab", "Naamán", "Giezi", "Balaam", "Balac", "Finees", "Hofni"
        ],
        // nf: Nombres Femeninos
        nf: [
            "Sara", "Rebeca", "Lea", "Míriam", "Débora", "Jael", "Dalila", "Rut", "Orfa", "Ana", "Penina", 
            "Mical", "Betsabé", "Tamar", "Jezabel", "Atalía", "Hulda", "Ester", "Zeres", "Jobed", "Elisabet", 
            "María", "Marta", "María Magdalena", "Salomé", "Juana", "Susana", "Safira", "Priscila", "Febe", 
            "Lidia", "Evodia", "Síntique", "Loida", "Eunice", "Agar", "Cetura", "Dina", "Potifera", "Sifrá", 
            "Fúa", "Rahab", "Cozbi", "Merab", "Rizpa", "Abisag", "Maaca"
        ],
        // gr: Grupos, Tribus, Sectas o Pares
        gr: [
            "Pedro y Juan", "Pablo y Silas", "Fariseos", "Saduceos", "Esenios", "Zelotes", "Levitas", "Sacerdotes", 
            "Filisteos", "Cananeos", "Amalecitas", "Jebuseos", "Heteos", "Amorreos", "Moabitas", "Amonitas", 
            "Caldeos", "Asirios", "Babilonios", "Egipcios", "Griegos", "Romanos", "Corintios", "Gálatas", 
            "Efesios", "Tesalonicenses", "Colosenses", "Moisés y Aarón", "Josué y Caleb", "Elías y Eliseo", 
            "David y Jonatán", "Aquila y Priscila", "Ananías y Safira", "Job y sus amigos", "Los 12 espías", 
            "Los 70 ancianos"
        ],
        // ci: Ciudades
        ci: [
            "Jericó", "Hebrón", "Samaria", "Nínive", "Babilonia", "Nazaret", "Capernaum", "Sodoma", "Gomorra", 
            "Tiro", "Sidón", "Corinto", "Roma", "Esmirna", "Ur", "Harán", "Canaán", "Egipto", "Hai", "Gabaón", 
            "Silo", "Gilgal", "Jerusalén", "Emaús", "Jope", "Cesarea", "Sicar", "Caná", "Tiberias", "Damasco", 
            "Tarso", "Derbe", "Iconio", "Tesalónica", "Berea", "Atenas", "Colosas", "Cirene", "Creta", "Chipre", 
            "Filadelfia", "Laodicea", "Pérgamo", "Tiatira", "Sardis", "Gat", "Ecrón", "Asdod", "Beerseba"
        ],
        // lu: Lugares Geográficos (No ciudades)
        lu: [
            "Río Jordán", "Mar Muerto", "Monte Hermón", "Mar Rojo", "Desierto de Zin", "Monte de los Olivos", 
            "Getsemaní", "Mar de Galilea", "Monte Tabor", "Río Nilo", "Río Éufrates", "Monte Gerizim", "Monte Ebal", 
            "Valle de Ela", "Sion", "Galaad", "Basán", "Líbano", "Monte Hor", "Monte Seir", "Torrente de Cedrón", 
            "Estanque de Siloé", "Estanque de Betesda", "Desierto de Judea", "Monte Gilboa", "Río Jaboc"
        ],
        // nu: Números, Cantidades, Edades
        nu: [
            "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "20", "24", "30", 
            "33", "40", "50", "70", "99", "100", "120", "153", "300", "365", "400", "430", "500", "600", "666", 
            "1000", "3000", "4000", "5000", "7000", "144000", "70 veces 7", "12 tribus", "12 apóstoles", 
            "30 monedas", "40 días", "40 años", "3 días", "7 años", "70 años", "127 años", "175 años", "90 años"
        ],
        // sy: Símbolos, Objetos, Elementos
        sy: [
            "Trigo", "Cizaña", "Vino", "Aceite", "Incienso", "Mirra", "Arca del Pacto", "Vara de Aarón", "Honda", 
            "Piedra", "Manto", "Candelabro", "Túnica", "Red", "Arca de Noé", "Torre de Babel", "Maná", 
            "Tablas de la Ley", "Becerro de oro", "Vellón", "Quijada de asno", "Columna de fuego", "Carro de fuego", 
            "Pergamino", "Horno de fuego", "Foso de leones", "Estrella", "Barca", "Perfume", "Corona de espinas", 
            "Cruz", "Lenguas de fuego", "Armadura", "Espada", "Trompeta", "Sello", "Copa", "Lámpara"
        ],
        // an: Animales
        an: [
            "León", "Oveja", "Cabra", "Camello", "Asno", "Buey", "Vaca", "Caballo", "Lobo", "Serpiente", "Paloma", 
            "Águila", "Cuervo", "Ballena", "Gusano", "Langosta", "Rana", "Mosquito", "Piojo", "Leopardo", "Osa", 
            "Zorra", "Gorrión", "Golondrina", "Cigüeña", "Avestruz", "Búho", "Murciélago", "Dragón", "Mula", "Cerdo"
        ],
        // co: Colores
        co: [
            "Azul", "Púrpura", "Blanco", "Negro", "Verde", "Carmesí", "Amarillo", "Bermejo", "Bronce", 
            "Oro", "Plata", "Gris", "Pardo", "Celeste"
        ]
    };

    // ==========================================
    // 3. VARIABLES Y LÓGICA DEL JUEGO
    // ==========================================
    let gameQuestions = [];
    let currentQuestionIndex = 0;
    let totalTime = 180;
    let hintsLeft = 3;
    let timerInterval = null;
    let isGameOver = false;

    // REFERENCIAS DOM
    const screens = {
        start: document.getElementById('startScreen'),
        game: document.getElementById('gameScreen'),
        gameOver: document.getElementById('gameOverScreen'),
        win: document.getElementById('winScreen')
    };

    const ui = {
        timer: document.getElementById('globalTimer'),
        progress: document.getElementById('progressDisplay'),
        question: document.getElementById('questionText'),
        hintText: document.getElementById('hintText'),
        wiresContainer: document.getElementById('wiresContainer'),
        hintLeds: document.querySelectorAll('.hint-led'),
        btnHint: document.getElementById('btnHint'),
        failReason: document.getElementById('failReason'),
        correctReveal: document.getElementById('correctAnswerReveal'),
        explosionOverlay: document.getElementById('explosion-overlay'),
        mainWrapper: document.querySelector('.game-wrapper')
    };

    // FUNCIONES PRINCIPALES
    function initGame() {
        totalTime = 180;
        hintsLeft = 3;
        currentQuestionIndex = 0;
        isGameOver = false;
        
        // Resetear efectos visuales
        ui.explosionOverlay.className = 'explosion-layer'; 
        ui.explosionOverlay.style.display = 'none';
        ui.mainWrapper.classList.remove('shake-screen');
        
        // Seleccionar 15 preguntas aleatorias
        const shuffledPool = [...fullQuestionPool].sort(() => 0.5 - Math.random());
        gameQuestions = shuffledPool.slice(0, 15);

        updateTimerDisplay();
        updateHintsDisplay();
        switchScreen('game');
        loadLevel();
        startTimer();
    }

    function loadLevel() {
        if(currentQuestionIndex >= gameQuestions.length) {
            gameWin();
            return;
        }

        const currentQ = gameQuestions[currentQuestionIndex];
        
        ui.question.innerText = currentQ.q;
        ui.hintText.innerText = "";
        ui.progress.innerText = `${currentQuestionIndex + 1} / 15`;

        // Generar Opciones (Cables)
        let options = [];
        const correctClean = cleanAnswer(currentQ.a);
        options.push({ text: correctClean, correct: true });

        // 1. Obtener distractores del PDF (Mismo tipo exacto)
        const sameTypePool = fullQuestionPool
            .filter(item => item.t === currentQ.t && cleanAnswer(item.a) !== correctClean)
            .map(item => cleanAnswer(item.a));
        
        // 2. Obtener distractores externos (Mismo tipo exacto)
        const externalPool = externalDistractors[currentQ.t] || externalDistractors['sy'];

        // 3. Mezclar pools
        const combinedDistractors = [...sameTypePool, ...externalPool];

        let distractors = [];
        let attempts = 0;
        
        // Buscar 3 respuestas falsas únicas
        while(distractors.length < 3 && attempts < 100) {
            attempts++;
            const randomDistractor = combinedDistractors[Math.floor(Math.random() * combinedDistractors.length)];
            
            if (randomDistractor && randomDistractor !== correctClean && !distractors.includes(randomDistractor)) {
                distractors.push(randomDistractor);
                options.push({ text: randomDistractor, correct: false });
            }
        }

        // Rellenar si falla
        while(options.length < 4) {
            options.push({ text: "Error de Datos", correct: false });
        }

        options.sort(() => 0.5 - Math.random());
        renderWires(options);
    }

    function cleanAnswer(text) {
        if(!text) return "";
        return text.split('(')[0].split('[')[0].trim();
    }

    function extractCitation(text) {
        if(!text) return "";
        const match = text.match(/\((.*?)\)/) || text.match(/\[(.*?)\]/);
        return match ? match[1] : "Referencia general";
    }

    function renderWires(options) {
        ui.wiresContainer.innerHTML = '';
        
        options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'wire-btn';
            btn.dataset.color = index % 4;
            btn.onclick = () => cutWire(opt, btn);
            
            btn.innerHTML = `
                <div class="wire-graphic">
                    <span class="cut-icon">✂️</span>
                </div>
                <span class="answer-text">${opt.text}</span>
            `;
            
            ui.wiresContainer.appendChild(btn);
        });
    }

    function cutWire(option, btnElement) {
        if(isGameOver) return;

        btnElement.classList.add('wire-cut');

        if(option.correct) {
            // ACIERTO
            totalTime += 2;
            ui.timer.classList.add('success-text');
            setTimeout(() => ui.timer.classList.remove('success-text'), 500);
            
            setTimeout(() => {
                currentQuestionIndex++;
                loadLevel();
            }, 600);
        } else {
            // ERROR -> BOOM
            triggerExplosion("CABLE INCORRECTO: DETONACIÓN");
        }
    }

    function startTimer() {
        if(timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if(totalTime > 0) {
                totalTime--;
                updateTimerDisplay();
            } else {
                triggerExplosion("TIEMPO AGOTADO");
            }
        }, 1000);
    }

    function triggerExplosion(reason) {
        isGameOver = true;
        clearInterval(timerInterval);

        ui.explosionOverlay.style.display = 'block';
        ui.explosionOverlay.classList.add('explode-anim');
        ui.mainWrapper.classList.add('shake-screen');

        setTimeout(() => {
            gameOver(reason);
            // ui.mainWrapper.classList.remove('shake-screen'); // Mantener vibración o quitarla
        }, 1200);
    }

    function gameOver(reason) {
        ui.failReason.innerText = reason;
        if(gameQuestions[currentQuestionIndex]) {
            ui.correctReveal.innerText = gameQuestions[currentQuestionIndex].a;
        }
        switchScreen('gameOver');
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        ui.timer.innerText = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if(totalTime < 30) ui.timer.classList.add('blink-urgent');
        else ui.timer.classList.remove('blink-urgent');
    }

    function useHint() {
        if(hintsLeft > 0 && !isGameOver) {
            hintsLeft--;
            updateHintsDisplay();
            const currentQ = gameQuestions[currentQuestionIndex];
            const citation = extractCitation(currentQ.a);
            ui.hintText.innerText = `>>> DATO DE INTELIGENCIA: ${citation}`;
        }
    }

    function updateHintsDisplay() {
        ui.hintLeds.forEach((led, idx) => {
            if(idx < hintsLeft) led.classList.add('active');
            else led.classList.remove('active');
        });
        ui.btnHint.disabled = (hintsLeft === 0);
    }

    function gameWin() {
        isGameOver = true;
        clearInterval(timerInterval);
        document.getElementById('timeLeftScore').innerText = ui.timer.innerText;
        switchScreen('win');
    }

    function switchScreen(screenName) {
        Object.values(screens).forEach(s => {
            if(s) s.classList.add('hidden-screen');
        });
        if(screens[screenName]) {
            screens[screenName].classList.remove('hidden-screen');
            screens[screenName].style.display = 'block';
        }
    }

    // Inicialización de eventos con chequeo de nulidad
    const btnStart = document.getElementById('btnStart');
    if(btnStart) btnStart.addEventListener('click', initGame);
    
    if(ui.btnHint) ui.btnHint.addEventListener('click', useHint);
});