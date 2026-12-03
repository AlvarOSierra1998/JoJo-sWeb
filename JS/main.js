/* ===== CONFIG:  aquí VAN LAS imágenes (rutas). Vacío = placeholder ===== */
const IMG = { araki: '', poster: '', hero: '', texto: 'img/fondocta.webp' };
const TBG_OP = .4, TBG_OP_MOVIL = .28; /* opacidad máxima del fondo: escritorio / móvil */
const PARTES = [
    ['Parte 1: Phantom Blood', 'Dio Brando se une a la familia Joestar '],
    ['Parte 2: Battle Tendency', 'Joseph Joestar y los Hombres Pilar.'],
    ['Parte 3: Stardust Crusaders', 'Viaje a Egipto para derrotar a DIO. Nacen los Stands.'],
    ['Parte 4: Diamond Is Unbreakable', 'Josuke Higashikata en la ciudad de Morioh.'],
    ['Parte 5: Golden Wind', 'Giorno Giovanna y la mafia italiana.'],
    ['Parte 6: Stone Ocean', 'Jolyne Cujoh en prisión.'],
    ['Parte 7: Steel Ball Run', 'La carrera a caballo a través de Estados Unidos.'],
    ['Parte 8: JoJolion', 'Misterio en Morioh tras el gran terremoto.'],
    ['Parte 9: The JOJOLands', 'Nueva historia ambientada en Hawái.']];

/* ===== MODALES: contenido de cada modal (uno por parte). Todo es opcional: vacío = placeholder ===== */
const MODALES = [
    /* Parte 1 */ {
        titulo: 'Phantom Blood',                  /* vacío = usa el título de la carta */
        portada: 'img/portada-modal1.webp',                 /* ej: 'img/p1/portada.webp' */
        fondo: 'img/fondo-modal1.webp',                   /* imagen de fondo del modal, ej: 'img/p1/fondo.webp' */
        fondoOp: .15,                /* opacidad del fondo (0 a 1) */
        fondoPos: 'center',          /* encuadre: 'center', 'left center', '20% center'... */
        descripcion: [`
            <p>Ambientada en la Inglaterra de finales del siglo XIX, Phantom Blood narra la rivalidad entre Jonathan Joestar, un joven noble de buen corazón, y su ambicioso y cruel hermano adoptivo, Dio Brando. 
                Dio busca arruinar la vida de Jonathan y adueñarse de la fortuna familiar; para lograrlo, utiliza una misteriosa máscara de piedra antigua que lo transforma en un poderoso vampiro inmortal.
                Para hacerle frente, Jonathan entrena en el Hamon (un arte marcial basado en la respiración que canaliza energía solar) bajo la guía de William Anthonio Zeppeli. 
                Tras una dura batalla donde derrotan a los secuaces de Dio, la historia culmina en un trágico viaje en barco hacia América, donde Jonathan se sacrifica para acabar con la cabeza de Dio y salvar a su amada Erina, sentando las bases de la larga maldición de la familia Joestar
            </p> 
            `],  //Mirar estilos del txt          /* un texto por párrafo: ['Párrafo 1', 'Párrafo 2'] (admite HTML: <b>, <a>...) */
        galeria: ['img/modal-galeria1.webp', 'img/modal-galeria2.webp', 'img/modal-galeria-3.webp',]                  /* imágenes: ['img/p1/v1.webp', 'img/p1/v2.webp', ...] */
    },
    /* Parte 2 */ {
        titulo: 'Battle Tendency',
        portada: 'img/modal-galeriabt-1.webp',
        fondo: 'img/modal-galeriabt-8.webp',
        fondoOp: .15,
        fondoPos: 'center',
        descripcion: [`
                <p>
                 Battle Tendency sigue a Joseph Joestar, el ingenioso y rebelde nieto de Jonathan, 
                 quien debe dominar su habilidad natural con el Hamon cuando despiertan los Hombres del Pilar (Kars, Esidisi y Wamuu), 
                 unos seres milenarios que buscan la Piedra Roja de Aja para volverse inmunes al sol y dominar el mundo. Junto a su rival y amigo Caesar Zeppeli y bajo el 
                 duro entrenamiento de la maestra Lisa Lisa, Joseph se enfrenta a estas amenazas en combates donde su astucia vale más que la fuerza bruta, 
                 culminando en una batalla final contra Kars como el "ser definitivo" al que logra derrotar expulsándolo al espacio exterior
                </p>
            `],
        galeria: ['img/modal-galeriabt-7.webp', 'img/modal-galeriabt-4.webp', 'img/modal-galeriabt-6.webp']

    },
    /* Parte 3 */ {
        titulo: "Stardust Crusaders",
        portada: "img/modal-galeriaSC-2.webp",
        fondo: "img/modal-galeriaSC.webp",
        fondoOp: .15,
        fondoPos: 'center',
        descripcion: [`
            <p>
                JoJo's Bizarre Adventure: Stardust Crusaders es la tercera parte de la saga creada por Hirohiko Araki, ambientada a finales de la década de 1980. La historia sigue a Jotaro Kujo, un joven japonés que descubre haber desarrollado un poder sobrenatural llamado Stand tras el inesperado regreso de DIO, el archienemigo inmortal de su familia. 
                Debido a que esta maldición pone en peligro mortal la vida de su madre, Holly, Jotaro se embarca en una peligrosa odisea de 50 días desde Tokio hasta El Cairo junto a su abuelo Joseph Joestar y un grupo de aliados con habilidades únicas. 
                A lo largo del viaje, deberán enfrentarse a decenas de asesinos enviados por DIO en combates estratégicos que definen el sistema de poderes característico de la franquicia
            
            </p>
            
            `],
        galeria: ['img/modal-galeriaSC-4.webp', 'img/modal-galeriaSC-6.webp', 'img/modal-galeriaSC-5.webp']
    },
    /* Parte 4 */ {
        titulo: "Diamond Is Unbreakable",
        portada: "img/modal-galeriaDU-2.webp",
        fondo: "img/modal-galeriaDU-3.webp",
        fondoOp: .15,
        fondoPos: "center",
        descripcion: [`
                <p>
                    En 1999, en el aparentemente tranquilo pueblo costero japonés de Morioh, Jotaro Kujo localiza a Josuke Higashikata, el hijo ilegítimo de su abuelo Joseph Joestar y usuario del Stand reparador Crazy Diamond, para advertirle sobre una oleada de nuevos usuarios de Stands despertados por una misteriosa flecha antigua. 
                    Lo que empieza como una investigación para recuperar el arco y la flecha de manos de criminales locales pronto une a Josuke con aliados como Koichi Hirose, Okuyasu Nijimura y el mangaka Rohan Kishibe, hasta que descubren una amenaza mucho más oscura escondida a plena vista: Yoshikage Kira, un metódico asesino en serie que lleva una vida ordinaria mientras mata mujeres con su Stand explosivo Killer Queen, obligando al grupo a unir fuerzas en una carrera contrarreloj para desenmascararlo y proteger su hogar.   
                </p>
            
            `],
        galeria: ['img/modal-galeriaDU-4.webp', 'img/modal-galeriaDU-5.webp', 'img/modal-galeriaDU-6.webp']

    },
    /* Parte 5 */ {
        titulo: "Golden Wind",
        portada: "img/modal-galeriaGW-2.webp",
        fondo: "img/modal-galeriaGW-10.webp",
        fondoOp: .15,
        fondoPos: "center",
        descripcion: [`
                <p>
                    Ambientada en la Italia de 2001, Golden Wind sigue a Giorno Giovanna, el hijo de DIO, en su misión de infiltrarse en la mafia Passione junto al capo Bruno Bucciarati para detener el tráfico de drogas. 
                    Tras descubrir que el líder de la organización, Diavolo, busca asesinar a su propia hija Trish Una, Giorno y su equipo se rebelan y emprenden una huida por el país. La historia culmina en Roma con una desesperada batalla por la Flecha Réquiem, un artefacto que otorga un poder absoluto a su Stand (Gold Experience Requiem) para derrotar a Diavolo y reformar la mafia desde dentro
                </p>
            `],
        galeria: ['img/modal-galeriaGW-6.webp', 'img/modal-galeriaGW-7.webp', 'img/modal-galeriaGW-8.webp']
    },
    /* Parte 6 */ {
        titulo: "Stone Ocean",
        portada: "img/modal-galeriaSO.webp",
        fondo: "img/modal-galeriaSO-3.webp",
        fondoOp: .15,
        fondoPos: "center",
        descripcion: [`
            <p>
                Florida, 2011. La vida de Jolyne Cujoh se desmorona cuando es incriminada injustamente por un accidente mortal y condenada a quince años en la brutal prisión de máxima seguridad Green Dolphin Street. 
                Sin embargo, su encarcelamiento no es casualidad: es el cebo de una trampa mortal diseñada por el padre Enrico Pucci, un fanático seguidor del difunto DIO. Al despertar un misterioso poder espiritual llamado Stone Free gracias a un amuleto enviado por su distanciado padre, Jotaro Kujo, Jolyne descubre que el verdadero objetivo de Pucci es robar los recuerdos y el alma de Jotaro para descifrar el secreto definitivo de DIO y llevar a la humanidad hacia un "nuevo paraíso". 
                Acorralada entre rejas y rodeada de asesinos con habilidades sobrenaturales, Jolyne deberá forjar alianzas desesperadas con otros reclusos y luchar contra el mismísimo destino antes de que el plan del sacerdote reinicie el universo entero.

            </p>
            
            `],
        galeria: ['img/modal-galeriaSO-4.webp', 'img/modal-galeriaSO-5.webp', 'img/modal-galeriaSO-6.webp']
    },
    /* Parte 7 */ {
        titulo: "Steel Ball Run",
        portada: "img/modal-galeriaSBR-2.webp",
        fondo: "img/modal-galeriaSBR-3.webp",
        fondoOp: .15,
        fondoPos: "center",
        descripcion: [`
            <p>
            En el Estados Unidos de 1890, un grupo de jinetes se embarca en la carrera de caballos más peligrosa del mundo sin saber que sus vidas dependen de una conspiración divina.
            Johnny Joestar es un exjinete prodigio que lo perdió todo tras quedar parapléjico. Su única esperanza de volver a caminar aparece cuando conoce a Gyro Zeppeli, un misterioso corredor extranjero que domina unas esferas de acero con un poder sobrenatural capaz de devolverle brevemente la movilidad. Decidido a descubrir su secreto, Johnny se inscribe junto a él en la Steel Ball Run: una travesía mortal de 6.000 kilómetros desde San Diego hasta Nueva York con un premio de 50 millones de dólares.
            Sin embargo, la competición es solo una tapadera. 
            Detrás del evento se esconde el presidente de los Estados Unidos, Funny Valentine, quien utiliza a los corredores como peones para rastrear las reliquias dispersas de un cadáver sagrado que otorga poderes extraordinarios. A medida que avanzan por tierras salvajes y se enfrentan a asesinos implacables, Johnny y Gyro deberán dominar sus nuevas habilidades para sobrevivir y evitar que el presidente obtenga un poder capaz de condenar al resto del mundo.
            </p>
            `],
        galeria: ['img/modal-galeriaSBR-6.webp', 'img/modal-galeriaSBR-7.webp', 'img/modal-galeriaSBR-8.webp']
    },
    /* Parte 8 */ {
        titulo: "JoJolion",
        portada: "img/modal-galeriaJL-6.webp",
        fondo: "img/modal-galeriaJL-7.webp",
        fondoOp: .15,
        fondoPos: "center",
        descripcion: [
            `
            <p>
                Ambientada en 2011 en una versión alternativa de la ciudad costera de Morioh tras el terremoto de Tōhoku, JoJolion sigue la historia de Josuke Higashikata, un joven amnésico rescatado cerca de unas misteriosas formaciones terrestres llamadas los «Ojos de Muro» y adoptado por la acaudalada familia Higashikata. 
                Mientras investiga su pasado, Josuke descubre que es el resultado de una fusión biológica provocada por el poder de «intercambio equivalente» de esa tierra, lo que lo involucra en una peligrosa conspiración liderada por los Humanos de Roca, una especie secreta que trafica con la fruta Locacaca, capaz de curar cualquier dolencia a cambio de petrificar otra parte del cuerpo. 
                Con el objetivo de obtener una variante injertada llamada la Nueva Locacaca para salvar a su madre biológica de una letal enfermedad de piedra heredada —la misma maldición que atormenta a los Higashikata—, Josuke deberá desentrañar los oscuros secretos de su familia adoptiva y enfrentarse en una carrera contrarreloj al líder de la organización, Tooru, cuyo Stand Wonder of U desata calamidades mortales contra cualquiera que intente perseguirlo.
            </p>`
        ],
        galeria: ['img/modal-galeriaJL-3.webp', 'img/modal-galeriaJL-4.webp', 'img/modal-galeriaJL-5.webp']
    },
    /* Parte 9 */ {
        titulo: "The JoJolands",
        portada: "img/modal-galeriaJLA-7.webp",
        fondo: "img/modal-galeriaJLA-6.webp",
        fondoOp: .15,
        fondoPos: "center",
        descripcion: [
            `
            <p>
                En Hawái, a inicios de los 2020, Jodio Joestar, 
                un adolescente de 15 años y pequeño gánster de Oahu junto a su hermano Dragona Joestar, 
                trabaja para la jefa de su escuela y jefa local de la mafia, Meryl Mei Qi, cuyo objetivo es volverse millonario dominando los "mecanismos" del mundo; la historia arranca cuando la pandilla —completada con el kleptómano 
                Paco Laburantes y Usagi Alohaoe— roba un diamante de 6 millones a la villa del mangaka Rohan Kishibe en la isla de Hawái, pero en el proceso descubre una misteriosa Roca de Lava (Lava Rock) capaz de atraer hacia su portador cualquier objeto de valor que toque, 
                lo que desata una cadena de persecuciones y alianzas: primero enfrentan al grupo Wild Cat Size en la selva, luego a los agentes Bobby Jean y Lulu enviados por Hacca Howler, actual cabeza de la empresa Howler, una corporación que genera riqueza generacional gracias a un método ancestral para crear 
                Rocas de Lava artificialmente usando un crucifijo de fulgurita y rayos sobre lava, y el conflicto escala cuando la Roca de Lava es usada para despojar a Howler de sus activos y se descubre un esquema de deudas por miles de millones detrás, llevando a Jodio y su equipo a confrontar tanto al banco Dolphin como 
                a la propia familia Howler en una lucha por el control de la riqueza en Hawái
            </p>

            `
        ],
        galeria: ['img/modal-galeriaJLA-9.webp', 'img/modal-galeriaJLA-10.webp', 'img/modal-galeriaJLA-11.webp']
    }
];

/* fondo de cada carta: un índice por parte (0 = Parte 1, 1 = Parte 2...). Vacío = placeholder gris */
const FONDOS = [];
FONDOS[0] = 'img/phantomblood.webp';
FONDOS[1] = 'img/modal-galeriabt.webp';
FONDOS[2] = 'img/modal-galeriaSC-3.webp';
FONDOS[3] = 'img/modal-galeriaDU-1.webp';
FONDOS[4] = 'img/modal-galeriaGW-1.webp';
FONDOS[5] = 'img/modal-galeriaSO-2.webp';
FONDOS[6] = 'img/modal-galeriaSBR.webp';
FONDOS[7] = 'img/modal-galeriaJL.webp';
FONDOS[8] = 'img/modal-galeriaJLA-8.webp';


const LOGOS = []; /* logo de cada parte: LOGOS[0]='img/parte1.webp', ... (vacío = logo general) */
const LOGO = document.getElementById('logoimg').src;
/* ===== INFLUENCIAS: contenido de cada barra. Todo es opcional: vacío = placeholder ===== */
const INFL = [
    {
        titulo: 'Moda',
        portada: 'img/gucciref.jpg',     /* imagen de la barra cerrada (vertical, motivo centrado) */
        imagenes: [                              /* las 4 imágenes de la cuadrícula al abrir (2x2) */
            'img/gyroversc.jpg', 'img/brunogucci.jpg',
            'img/rohangucci.png', 'img/versace.jpg',
        ],
        descripcion: [                           /* un elemento = un párrafo (admite HTML: <b>, <a>...) */
            `La moda es una de las grandes pasiones de Araki y se nota en cada página de JoJo. Sus personajes no se limitan a luchar: posan como modelos de revista, con siluetas muy estilizadas, un vestuario cuidado hasta el último detalle y un uso del color tan atrevido como el de una pasarela. Entre sus referentes confiesa admirar a diseñadores como <b>Christian Dior</b> y <b>Gianni Versace</b>.`,
            `Muchas de sus viñetas y portadas parten de editoriales de moda y de las ilustraciones de los años 80, como las del ilustrador <b>Tony Viramontes</b>. De ahí nacen las famosas «JoJo poses»: torsos retorcidos, manos junto al rostro y miradas desafiantes que parecen sacadas de una sesión de fotos. En <i>Golden Wind</i>, ambientada en Italia, esa huella es especialmente visible, con homenajes a catálogos de Versace.`,
            `Esa mirada de moda ha acabado cruzando a la realidad: Araki ha colaborado con <b>Gucci</b>, para quien dibujó ilustraciones con sus personajes, y su obra ha llegado hasta el <b>Museo del Louvre</b> con la historia <i>Rohan au Louvre</i>. Un mangaka cuyo estilo se parece tanto a la alta costura que las marcas de lujo no han tardado en llamar a su puerta.`
        ]
    },
    {
        titulo: 'Escultura',
        portada: 'img/gulianoesc.png',
        imagenes: ['img/gulianoesc.png', 'img/diojjba.webp', 'img/piedadesc.webp', 'img/jjbagw.webp'],
        descripcion: [
            `Para Araki el arte clásico es el esqueleto de su estilo. Las anatomías estilizadas, las mandíbulas marcadas, los músculos desarrollados y los rasgos fuertes de sus personajes recuerdan a las obras maestras de los museos italianos. Incluso se ha comparado el aspecto de <b>Giorno</b> con el <i>David</i> de <b>Michelangelo</b>.`,
            `Esa herencia se ve sobre todo en las poses. Los cuerpos giran sobre sí mismos con un equilibrio imposible, como las figuras del Renacimiento, y los fans acabaron bautizando esa forma de posar como «<i>JoJo dachi</i>». No es casualidad: Araki ha recurrido a libros de arte sobre Michelangelo para entender las proporciones del cuerpo humano y llevarlas a su manga.`,
            `La parte 5, <i>Golden Wind</i>, es donde esta influencia brilla más, porque la historia transcurre en Italia, la cuna del arte renacentista. Obras como la <i>Piedad</i> o el retrato de Giuliano de’ Medici, ambas de Michelangelo, ayudan a entender ese lenguaje de cuerpos monumentales y gestos solemnes que Araki convierte en acción.`
        ]
    },
    {
        titulo: 'Pintura',
        portada: 'img/pintura-1.jpg',
        imagenes: ['img/viramont-1.webp', 'img/viramont-2.webp', 'img/viramont.webp', 'img/viramont-6.webp'],
        descripcion: [
            `La pintura y la ilustración han alimentado el lenguaje visual de Araki. Uno de sus referentes más claros es <b>Tony Viramontes</b>, ilustrador de moda de los años 80 de trazo expresivo y colores intensos. Varias escenas de los primeros años de JoJo parten de sus dibujos: la fotografía de Dio mostrando la marca de los Joestar se basa en una ilustración de 1985, y el sombrero y el pañuelo de Kars proceden de otra de 1981.`,
            `Su mirada llega también a la pintura clásica y moderna. Algunos análisis ven en sus colores planos y contrastados una influencia del sintetismo de <b>Gauguin</b>, visible en una pintura creada para su exposición <i>Ripples of Adventure</i>, y la elegancia de la pintura renacentista italiana, con nombres como <b>Botticelli</b>, planea sobre la forma de componer sus personajes.`,
            `El resultado son viñetas pensadas casi como cuadros: poses dramáticas y expresivas, composiciones que invitan a detenerse a mirar y colores que cambian de una ilustración a otra, como si cada portada fuera un lienzo distinto.`
        ]
    },
    {
        titulo: 'Música',
        portada: 'img/jimi.jpg',
        imagenes: ['img/jimi-hendrix-fondo.jpg', 'img/elvis.webp', 'img/king-crimson.webp', 'img/dio.webp'],
        descripcion: [
            `La música es la banda sonora invisible de JoJo. Desde la parte 3, muchos Stands toman su nombre de grupos y canciones de rock y pop occidental, un homenaje constante que recorre toda la obra: <b>Stone Free</b> viene de Jimi Hendrix, <b>The Wonder of U</b> de Elvis Presley, <b>Crazy Diamond</b> de Pink Floyd, <b>Highway Star</b> de Deep Purple y <b>King Crimson</b> del grupo británico del mismo nombre.`,
            `Araki ha comentado que la música forma parte de su proceso creativo y que suele trabajar rodeado de rock para inspirarse. Artistas como Elvis Presley, Jimi Hendrix, King Crimson o Ronnie James Dio, cuyo nombre muchos fans asocian con el del villano, aparecen una y otra vez como guiños para quien conozca sus canciones.`,
            `Cada nombre es una pequeña pista para el lector atento: conocer la canción o la banda detrás de cada Stand añade una capa extra de significado y convierte la lectura en una especie de playlist ilustrada.`
        ]
    }
];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ph = (i, t, k) => `<div class="ph ${k || ''}" style="--b:hsl(${i * 47 % 360} 45% 32%)">${t}</div>`;
if (IMG.hero) $('#collage').style.background = `url(${IMG.hero}) center/cover`;
$$('[data-k]').forEach(e => { const u = IMG[e.dataset.k]; if (u) { e.style.backgroundImage = `url(${u})`; e.textContent = '' } });

/* ===== Cartas de partes ===== */
const track = $('#track');
PARTES.forEach((p, i) => {
    const c = document.createElement('li'); c.className = 'card';
    c.innerHTML = `<div class="img ph" aria-hidden="true" style="--b:hsl(${i * 47 % 360} 35% 28%)">${FONDOS[i] ? '' : i + 1}</div><img class="plogo" src="${LOGOS[i] || LOGO}" alt="" loading="lazy"><div class="t"><h3><button type="button" class="cbtn" aria-haspopup="dialog">${p[0]}</button></h3><p>${p[1]}</p></div>`;
    /* imagen de fondo propia de cada carta */
    if (FONDOS[i]) { $('.img', c).style.backgroundImage = `url("${FONDOS[i]}")`; c.classList.add('has-img') }
    c.onclick = () => openModal(i);
    track.append(c)
});
/* rueda controla el desplazamiento horizontal con el ratón encima */
track.addEventListener('wheel', e => {
    const max = track.scrollWidth - track.clientWidth, d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if ((d > 0 && track.scrollLeft < max - 1) || (d < 0 && track.scrollLeft > 0)) { e.preventDefault(); track.scrollLeft += d }
}, { passive: false });

/* ===== Modal ===== */
const modal = $('#modal'), min = $('.in', modal); let rvObs, lastFocus;
/* capa de fondo del modal (imagen opcional, se controla desde MODALES) */
const mbg = document.createElement('div'); mbg.className = 'mbg'; mbg.setAttribute('aria-hidden', 'true'); modal.prepend(mbg);
function openModal(i) {
    const p = PARTES[i], m = MODALES[i] || {};
    const titulo = m.titulo || p[0];
    const desc = (m.descripcion && m.descripcion.length) ? m.descripcion : [p[1], 'DESCRIPCIÓN: aquí va el texto completo de la parte, personajes, Stands y contexto.'];
    const gal = (m.galeria && m.galeria.length) ? m.galeria : [null, null, null];
    const cover = m.portada ? `<img class="mimg" src="${m.portada}" alt="Portada de ${titulo}" loading="lazy">` : ph(i, 'PORTADA ' + (i + 1), 'cover');
    const items = gal.map((it, n) => {
        const src = it && it.src || it, alt = it && it.alt || `${titulo}: imagen ${n + 1}`;
        return src ? `<img class="rv mimg" src="${src}" alt="${alt}" loading="lazy" decoding="async">` : `<div class="rv ph" style="--b:hsl(${(i + (n + 1) * 3) * 47 % 360} 45% 32%)">Vol. ${(i + n + 1) % 9 + 1}</div>`
    }).join('');
    mbg.style.backgroundImage = m.fondo ? `url("${m.fondo}")` : 'none';
    mbg.style.opacity = m.fondo ? (m.fondoOp ?? .15) : 0;
    mbg.style.backgroundPosition = m.fondoPos || 'center';
    min.innerHTML = `<article class="mtop"><figure class="cover rv l${m.portada ? ' has-img' : ''}">${cover}<figcaption class="sr">Portada de ${titulo}</figcaption></figure>
 <div class="box rv r"><h2 id="mtitle">${titulo}</h2>${desc.map(t => `<p>${t}</p>`).join('')}</div></article>
 <h3 class="rv">GALERÍA</h3><div class="gal">${items}</div>`;
    lastFocus = document.activeElement; document.body.classList.add('lock'); modal.scrollTop = 0; modal.classList.add('on');
    modal.removeAttribute('aria-hidden'); modal.setAttribute('aria-labelledby', 'mtitle'); $('.x', modal).focus({ preventScroll: true });
    rvObs && rvObs.disconnect();
    rvObs = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { root: modal, threshold: .15 });
    $$('.rv', modal).forEach(e => rvObs.observe(e));
}
function closeModal() { modal.classList.remove('on'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }) }
$('.x', modal).onclick = closeModal;
addEventListener('keydown', e => e.key === 'Escape' && closeModal());

/* ===== Influencias ===== */
const bars = $('#bars');
INFL.forEach((n, i) => {
    const b = document.createElement('li'); b.className = 'bar';
    /* 4 imágenes de la cuadrícula: una ruta o { src, alt } */
    const imgs = (n.imagenes && n.imagenes.length) ? n.imagenes.slice(0, 4) : [null, null, null, null];
    const grid = imgs.map((it, k) => {
        const src = it && it.src || it, alt = it && it.alt || `${n.titulo}: imagen ${k + 1}`;
        return src ? `<img src="${src}" alt="${alt}" loading="lazy" decoding="async">` : ph(i * 4 + k, 'Img ' + (k + 1))
    }).join('');
    const desc = (n.descripcion && n.descripcion.length) ? n.descripcion : [`DESCRIPCIÓN de la influencia de ${n.titulo.toLowerCase()} en JoJo's.`];
    const face = n.portada
        ? `<div class="face" aria-hidden="true" style="background:url('${n.portada}') center/cover no-repeat"></div>`
        : `<div class="face ph" aria-hidden="true" style="--b:hsl(${i * 70 + 300} 30% 22%)"></div>`;
    b.innerHTML = `${face}<div class="lbl" aria-hidden="true">${n.titulo}</div><button type="button" class="bbtn" aria-expanded="false" aria-label="Abrir influencia: ${n.titulo}"></button>
 <button class="x" aria-label="Cerrar">✕</button>
 <div class="open"><div class="grid4">${grid}</div>
 <article class="desc"><h3>${n.titulo}</h3>${desc.map(t => `<p>${t}</p>`).join('')}</article></div>`;
    b.onclick = e => { if (!b.classList.contains('open')) { $$('.bar').forEach(o => { o !== b && o.classList.add('shrink', 'sib') }); b.classList.add('open'); $('.bbtn', b).setAttribute('aria-expanded', 'true') } };
    $('.x', b).onclick = e => { e.stopPropagation(); $$('.bar').forEach(o => o.classList.remove('open', 'shrink', 'sib')); $$('.bbtn').forEach(x => x.setAttribute('aria-expanded', 'false')) };
    bars.append(b)
});

/* ===== Footer ゴゴゴ ===== */
const gg = $('#gogogo');
for (let i = 0; i < 14; i++) {
    const s = document.createElement('span'); s.textContent = 'ゴ';
    s.style.left = (i * 7.2 + Math.random() * 3) + '%'; s.style.top = (Math.random() * 130) + 'px';
    s.style.rotate = (-15 + Math.random() * 30) + 'deg'; s.dataset.s = .4 + Math.random(); gg.append(s)
}

/* ===== Texto reactivo por letras ===== */
const rp = $('#reactive'), txt = rp.textContent; rp.textContent = '';
const letters = [];
txt.split(' ').forEach((w, wi, arr) => {
    const ws = document.createElement('span'); ws.className = 'w';
    [...w].forEach(ch => {
        const c = document.createElement('span'); c.className = 'c'; c.textContent = ch;
        c.dataset.x = (Math.random() - .5) * 500; c.dataset.y = (Math.random() - .5) * 400; c.dataset.r = (Math.random() - .5) * 160;
        ws.append(c); letters.push(c)
    });
    rp.append(ws); if (wi < arr.length - 1) rp.append(' ')
});
rp.querySelectorAll('.w').forEach(w => w.setAttribute('aria-hidden', 'true'));
const srt = document.createElement('span'); srt.className = 'sr'; srt.textContent = txt; rp.prepend(srt);

/* ===== Reveal general (aparece/desaparece) ===== */
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: .2 });
$$('#araki .rv').forEach(e => io.observe(e));

/* ===== Bucle de scroll ===== */
const hero = $('#hero'), collage = $('#collage'), logo = $('#logo'), veil = $('#veil'), cue = $('#cue'),
    texto = $('#texto'),
    tbg = $('#tbg-in'),
    infl = $('#infl'), barEls = $$('.bar'), gspans = $$('#gogogo span');
/* imagen de fondo de la sección de texto (la posición y el tamaño se controlan en el CSS con .img) */
if (IMG.texto) { tbg.style.backgroundImage = `url("${IMG.texto}")`; tbg.classList.add('img') }
function prog(el) { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)) }
let tick = false;
function update() {
    tick = false;
    /* hero: fondo aparece, logo se reduce y desaparece; parallax */
    const p = prog(hero);
    collage.style.opacity = clamp(p * 1.6);
    collage.style.transform = `translateY(${-p * 12}%) scale(${1 + p * .1})`;
    veil.style.opacity = clamp(p * 2);
    const s = 1 - clamp(p * 1.5);
    logo.style.transform = `scale(${s})`; logo.style.opacity = s; cue.style.opacity = .7 * (1 - clamp(p * 5));
    /* texto: letras se unen/separan según posición en la sección */
    const r = texto.getBoundingClientRect(), t = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight * .6);
    const sc = clamp(Math.abs(t) * 1.4 - .15);
    /* fondo del texto: aparece/desaparece con el scroll + parallax (solo el fondo) */
    tbg.style.opacity = (innerWidth < 800 ? TBG_OP_MOVIL : TBG_OP) * clamp(1 - Math.abs(t) * 1.1);
    tbg.style.transform = `translateY(${-clamp(t, -1, 1) * 8}%)`;
    letters.forEach((c, i) => {
        const k = clamp(sc * 1.3 - (i % 7) * .03);
        c.style.transform = `translate(${c.dataset.x * k}px,${c.dataset.y * k}px) rotate(${c.dataset.r * k}deg)`; c.style.opacity = 1 - k
    });
    /* influencias: barras suben/bajan una a una */
    const q = prog(infl);
    barEls.forEach((b, i) => {
        const v = clamp((q * 1.5 - i * .15) / .25);
        const dir = i % 2 ? -1 : 1; b.style.transform = `translateY(${(1 - v) * dir * 120}%)`; b.style.opacity = v
    });
    /* footer ゴゴゴ */
    const fr = gg.getBoundingClientRect(), fv = clamp(1 - fr.top / innerHeight);
    gspans.forEach(e => { e.style.transform = `translateY(${(1 - fv) * 80 * e.dataset.s}px)`; e.style.opacity = fv });
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update) } }, { passive: true });
addEventListener('resize', update); update();

/*********************STANDS BOCETOS********************* */

/* =====================================================================
   SECCIONES NUEVAS: BOCETOS (scroll diagonal) y STANDS (scroll horizontal)
   Las dos son "pinned": la sección es alta, su contenido queda fijo (sticky)
   y el scroll vertical mueve el contenido. Con suavizado (inercia).
   ===================================================================== */
(() => {
    'use strict';
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const pad = n => String(n).padStart(2, '0');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* progreso 0..1 dentro de una sección alta con hijo sticky */
    const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)) };

    /* motor: lleva "cur" suavemente hacia el progreso real y llama a draw(cur) */
    function run(sec, n, draw, measure) {
        const tgt = () => prog(sec) * (n - 1);
        measure(); let cur = tgt(), raf = 0;
        const step = () => {
            const t = tgt(); cur += (t - cur) * .12;
            if (Math.abs(t - cur) < .0008) { cur = t; raf = 0 } else raf = requestAnimationFrame(step);
            draw(cur)
        };
        addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(step) }, { passive: true });
        addEventListener('resize', () => { measure(); draw(cur = tgt()) });
        draw(cur);
        /* ir a la posición i (botones, teclado, clic) */
        return { goto: i => scrollTo({ top: scrollY + sec.getBoundingClientRect().top + clamp(i, 0, n - 1) / (n - 1) * (sec.offsetHeight - innerHeight), behavior: 'smooth' }) };
    }

    /* ============================ BOCETOS ============================ */
    function bocetos() {
        const sec = $('#bocetos'); if (!sec || reduce) return;
        const items = $$('.bc-item', sec), n = items.length, stage = $('.bc-stage', sec),
            title = $('.bc-title', sec), desc = $('.bc-desc', sec), now = $('.bc-now', sec), bar = $('.bc-bar i', sec);
        $('.bc-tot', sec).textContent = pad(n);
        let dx = 0, dy = 0, active = -1, tm;
        const measure = () => {
            const m = innerWidth < 800;
            dx = stage.clientWidth * (m ? .3 : .36);   /* recorrido horizontal entre obras */
            dy = stage.clientHeight * (m ? .24 : .3);  /* recorrido vertical (diagonal) */
            sec.style.height = ((n - 1) * 85 + 100) + 'vh'
        };
        const setInfo = i => {
            const put = () => {
                title.textContent = $('.bc-cap-title', items[i]).textContent;
                desc.textContent = $('.bc-cap-desc', items[i]).textContent;
                now.textContent = pad(i + 1);
                title.classList.remove('bc-out'); desc.classList.remove('bc-out')
            };
            items.forEach((li, k) => k === i ? li.setAttribute('data-active', '') : li.removeAttribute('data-active'));
            if (active === -1) return put();
            title.classList.add('bc-out'); desc.classList.add('bc-out');
            clearTimeout(tm); tm = setTimeout(put, 220)
        };
        const draw = t => {
            items.forEach((li, i) => {
                const d = i - t, a = Math.abs(d);
                /* siguiente: abajo-derecha, pequeño. anterior: arriba-izquierda, se desvanece */
                const s = d >= 0 ? Math.max(.3, 1 - d * .5) : Math.max(.3, 1 + d * .5);
                const o = d >= 0 ? clamp(1 - d * .62) : clamp(1 + d * 1.5);
                li.style.transform = `translate(-50%,-50%) translate3d(${d * dx}px,${d * dy}px,0) scale(${s}) rotateY(calc(var(--mx) * 6deg)) rotateX(calc(var(--my) * -5deg))`;
                li.style.opacity = o;
                li.style.visibility = o < .01 ? 'hidden' : 'visible';
                li.style.zIndex = 100 - Math.round(a * 10);
                li.style.setProperty('--dim', (clamp(a) * .6).toFixed(3))
            });
            const idx = clamp(Math.round(t), 0, n - 1);
            if (idx !== active) { setInfo(idx); active = idx }
            bar.style.transform = `scaleX(${n > 1 ? t / (n - 1) : 1})`
        };
        const eng = run(sec, n, draw, measure);
        items.forEach((li, i) => li.addEventListener('click', () => i !== active && eng.goto(i)));
        /* ratón: ligera inclinación 3D del marco */
        sec.addEventListener('pointermove', e => {
            const r = sec.getBoundingClientRect();
            stage.style.setProperty('--mx', (((e.clientX - r.left) / r.width - .5) * 2).toFixed(3));
            stage.style.setProperty('--my', (((e.clientY - r.top) / r.height - .5) * 2).toFixed(3))
        })
    }

    /* ============================ STANDS ============================ */
    const STAT = ['Poder destructivo', 'Velocidad', 'Alcance', 'Resistencia', 'Precisión', 'Potencial de desarrollo'];
    const RANK = { A: 5, B: 4, C: 3, D: 2, E: 1 };
    /* gráfico hexagonal de estadísticas a partir de data-stats="A,A,C,A,A,A" */
    function radar(el, stats) {
        const R = 58, c = 100, pt = (j, r) => { const a = (-90 + j * 60) * Math.PI / 180; return [c + r * Math.cos(a), c + r * Math.sin(a)] };
        const hex = k => [0, 1, 2, 3, 4, 5].map(j => pt(j, R * k / 5).join(',')).join(' ');
        const rings = [1, 2, 3, 4, 5].map(k => `<polygon class="st-ring" points="${hex(k)}"/>`).join('');
        const axes = [0, 1, 2, 3, 4, 5].map(j => { const [x, y] = pt(j, R); return `<line class="st-axis" x1="100" y1="100" x2="${x}" y2="${y}"/>` }).join('');
        const lets = stats.map((s, j) => { const [x, y] = pt(j, R + 20); return `<text class="st-lt" x="${x}" y="${y}">${s}</text>` }).join('');
        el.innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="Estadísticas: ${stats.map((s, j) => STAT[j] + ' ' + s).join(', ')}"><circle class="st-rim" cx="100" cy="100" r="96"/><circle class="st-tick" cx="100" cy="100" r="96"/>${rings}${axes}<polygon class="st-poly"/>${lets}</svg>`;
        const poly = $('.st-poly', el), v = stats.map((s, j) => { const p = pt(j, R * (RANK[s] || 0) / 5); return [p[0] - c, p[1] - c] });
        /* k = 0..1: el polígono "crece" desde el centro */
        return k => { k = k * k * (3 - 2 * k); poly.setAttribute('points', v.map(p => `${c + p[0] * k},${c + p[1] * k}`).join(' ')) }
    }

    function stands() {
        const sec = $('#stands'); if (!sec) return;
        const cards = $$('.st-card', sec), n = cards.length, track = $('.st-track', sec), view = $('.st-viewport', sec),
            now = $('.st-now', sec), bar = $('.st-bar i', sec), prev = $('.st-prev', sec), next = $('.st-next', sec);
        $('.st-tot', sec).textContent = pad(n);
        const rd = cards.map(c => radar($('.st-radar', c), c.dataset.stats.split(',').map(s => s.trim().toUpperCase())));
        if (reduce) { rd.forEach(f => f(1)); return }
        const P = cards.map(c => ({ fig: $('.st-fig', c), name: $('.st-name', c), body: $('.st-body', c) }));
        let cw = 0, step = 0, x0 = 0, idx = 0;
        const measure = () => {
            cw = cards[0].offsetWidth;
            step = cw + (parseFloat(getComputedStyle(track).columnGap) || 0);
            x0 = (view.clientWidth - cw) / 2;
            sec.style.height = ((n - 1) * 90 + 100) + 'vh'
        };
        const draw = t => {
            track.style.transform = `translate3d(${x0 - t * step}px,0,0)`;
            cards.forEach((c, i) => {
                const d = i - t, a = Math.abs(d), p = P[i];
                c.style.setProperty('--dim', clamp(a * .55).toFixed(3));
                p.fig.style.transform = `translate3d(${-d * cw * .07}px,0,0)`;      /* imagen: más lenta */
                p.name.style.transform = `translate3d(${d * cw * .16}px,0,0)`;      /* título: más rápido */
                p.body.style.opacity = clamp(1.3 - a * 1.5);
                p.body.style.transform = `translate3d(0,${a * 24}px,0)`;
                rd[i](clamp(1.25 - a * 1.4))
            });
            idx = clamp(Math.round(t), 0, n - 1);
            now.textContent = pad(idx + 1);
            prev.disabled = idx === 0; next.disabled = idx === n - 1;
            bar.style.transform = `scaleX(${n > 1 ? t / (n - 1) : 1})`
        };
        const eng = run(sec, n, draw, measure);
        prev.addEventListener('click', () => eng.goto(idx - 1));
        next.addEventListener('click', () => eng.goto(idx + 1));
        /* teclado: flechas izquierda/derecha cuando la sección está en pantalla */
        addEventListener('keydown', e => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.body.classList.contains('lock')) return;
            const r = sec.getBoundingClientRect();
            if (r.top > innerHeight * .5 || r.bottom < innerHeight * .5) return;
            e.preventDefault(); eng.goto(idx + (e.key === 'ArrowRight' ? 1 : -1))
        })
    }

    bocetos(); stands()
})();