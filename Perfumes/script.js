/* ==========================================================================
   BASE DE DATOS CON DESCRIPCIONES
   ========================================================================== */
const perfumes = [
    {
        nombre: "Lattafa Khamrah",
        marca: "Lattafa",
        aroma: "Dulce / Gourmand",
        precio: 104900,
        imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop&q=60",
        badge: "🔥 Top Ventas",
        descripcion: "Khamrah es una lujosa combinación de notas cálidas y dulces. Destaca por su aroma a canela, praliné, dátiles y un fondo avainillado irresistible. Ideal para climas fríos and salidas nocturnas."
    },
    {
        nombre: "Afnan 9PM",
        marca: "Afnan",
        aroma: "Dulce / Oriental",
        precio: 121000,
        imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&auto=format&fit=crop&q=60",
        badge: "⭐ Popular",
        descripcion: "9PM es una fragancia enérgica y ultra seductora. Abre con notas de manzana, canela y lavanda, evolucionando hacia una vainilla dulce y árabes profundo. Famoso por su increíble duración en fiestas."
    },
    {
        nombre: "Lattafa Asad",
        marca: "Lattafa",
        aroma: "Especiada",
        precio: 89000,
        imagen: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&auto=format&fit=crop&q=60",
        badge: "🔥 Top Ventas",
        descripcion: "Asad es un perfume maduro, imponente y misterioso. Con marcadas notas de pimienta negra, café, tabaco y un fondo de vainilla con ámbar. Una excelente opción elegante y masculina para la noche."
    },
    {
        nombre: "Honor & Glory",
        marca: "Lattafa",
        aroma: "Gourmand",
        precio: 86000,
        imagen: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=500&auto=format&fit=crop&q=60",
        badge: "🆕 Nuevo",
        descripcion: "Bade'e Al Oud Honor & Glory destaca por una salida frutal única de piña brulée, acompañada de canela, pimienta, vainilla y cachemira. Es un aroma dulce, cremoso y sumamente adictivo."
    },
    {
        nombre: "Rasasi Hawas",
        marca: "Rasasi",
        aroma: "Fresca",
        precio: 138000,
        imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&auto=format&fit=crop&q=60",
        badge: "⭐ Popular",
        descripcion: "Hawas combina notas marinas, manzana, bergamota y canela, logrando una frescura acuática inigualable y duradera. Es el perfume perfecto para el uso diario en verano y climas cálidos."
    },
    {
        nombre: "Club De Nuit Intense",
        marca: "Armaf",
        aroma: "Amaderada",
        precio: 130000,
        imagen: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500&auto=format&fit=crop&q=60",
        badge: "🔥 Top Ventas",
        descripcion: "Una leyenda de la perfumería árabe. Abre con un limón cítrico punzante que evoluciona rápidamente a un corazón ahumado de piña, abedul y almizcle. Proyecta poder, elegancia y madurez."
    },
    {
        nombre: "Turathi Blue",
        marca: "Afnan",
        aroma: "Cítrica",
        precio: 145000,
        imagen: "https://images.unsplash.com/photo-1615655096345-61a54750068d?w=500&auto=format&fit=crop&q=60",
        badge: "⭐ Recomendado",
        descripcion: "Turathi Blue es una explosión revitalizante de pomelo y mandarina, apoyada sobre un fondo de maderas nobles y ámbar gris. Un aroma limpio, súper refinado e ideal para la oficina o el día a día."
    },
    {
        nombre: "Nebras",
        marca: "Lattafa",
        aroma: "Vainilla",
        precio: 98000,
        imagen: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=500&auto=format&fit=crop&q=60",
        badge: "🆕 Nuevo",
        descripcion: "Nebras es una caricia gourmand. Ofrece notas de frutos rojos, mandarina, cacao, rosa y una dosis masiva de vainilla azucarada combinada con ámbar. Cálido, dulce y sumamente reconfortante."
    },
    {
        nombre: "Vintage Radio",
        marca: "Lattafa",
        aroma: "Amaderada",
        precio: 110000,
        imagen: "https://images.unsplash.com/photo-1588405748373-122b2321bc31?w=500&auto=format&fit=crop&q=60",
        badge: "⭐ Recomendado",
        descripcion: "Vintage Radio destaca por su nota cremosa e hipnótica de palo santo, ciruela y lavanda. Es un aroma amaderado moderno, sutilmente dulce y sumamente distinguido, ideal para marcar la diferencia."
    },
    {
        nombre: "Detour Noir",
        marca: "Al Haramain",
        aroma: "Amaderada",
        precio: 102000,
        imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&auto=format&fit=crop&q=60",
        badge: "🔥 Top Ventas",
        descripcion: "Detour Noir es una composición exquisita de manzana verde, jazmín, lavanda y violeta sobre una base de vainilla, sándalo y maderas. Un perfume adictivo, versátil y equilibrado."
    }
];

/* ==========================
   CONTENEDORES DEL DOM
========================== */
const gridProductos = document.getElementById("grid-productos");
const vistaCatalogo = document.getElementById("vista-catalogo");
const vistaProductoInterno = document.getElementById("vista-producto-interno");
const resultCount = document.getElementById("result-count");

/* ==========================
   RENDER DEL CATÁLOGO
========================== */
function mostrarPerfumes(lista) {
    if (!gridProductos) return;
    gridProductos.innerHTML = "";
    
    // Actualizar el contador de resultados reales
    if (resultCount) {
        resultCount.textContent = `${lista.length} ${lista.length === 1 ? 'producto encontrado' : 'productos encontrados'}`;
    }

    if(lista.length === 0) {
        gridProductos.innerHTML = `
            <div class="no-results">
                <strong>No hay resultados</strong>
                Intentá cambiando los términos de búsqueda o los filtros aplicados.
            </div>`;
        return;
    }

    lista.forEach(perfume => {
        const nombreEscapado = perfume.nombre.replace(/'/g, "\\'");

        gridProductos.innerHTML += `
        <div class="card">
            <div class="card-img-wrap">
                <span class="badge">${perfume.badge}</span>
                <img src="${perfume.imagen}" alt="${perfume.nombre}">
            </div>
            <div class="card-body">
                <span class="card-marca">${perfume.marca}</span>
                <h3>${perfume.nombre}</h3>
                <p class="card-aroma">${perfume.aroma}</p>
                <div class="precio">$${perfume.precio.toLocaleString()}</div>
                <button onclick="verDetalles('${nombreEscapado}')">Ver Detalles</button>
            </div>
        </div>
        `;
    });
}

/* ==========================
   CÁLCULO DE FILTROS & ORDENAMIENTO
========================== */
const buscador = document.getElementById("buscador");
const selectorOrden = document.getElementById("ordenar");
const asideFiltros = document.getElementById("sidebar");

function aplicarFiltros() {
    const texto = buscador ? buscador.value.toLowerCase() : "";
    
    // Obtener qué checkboxes están activos
    const checkboxes = asideFiltros ? asideFiltros.querySelectorAll("input[type='checkbox']:checked") : [];
    
    let filtrosMarcas = [];
    let filtrosAromas = [];
    
    checkboxes.forEach(cb => {
        const tipo = cb.getAttribute("data-tipo");
        if (tipo === "marca") filtrosMarcas.push(cb.value.toLowerCase());
        if (tipo === "aroma") filtrosAromas.push(cb.value.toLowerCase());
    });

    let resultado = perfumes.filter(perfume => {
        // Filtro 1: Buscador de texto superior
        const coincideTexto = perfume.nombre.toLowerCase().includes(texto) ||
                              perfume.marca.toLowerCase().includes(texto) ||
                              perfume.aroma.toLowerCase().includes(texto);

        // Filtro 2: Marcas laterales (si hay marcadas)
        const coincideMarca = filtrosMarcas.length === 0 || filtrosMarcas.includes(perfume.marca.toLowerCase());

        // Filtro 3: Aromas laterales (si hay marcadas)
        const coincideAroma = filtrosAromas.length === 0 || filtrosAromas.some(f => perfume.aroma.toLowerCase().includes(f));

        return coincideTexto && coincideMarca && coincideAroma;
    });

    // Control de Ordenamiento según el selector de tu CSS
    const opcionOrden = selectorOrden ? selectorOrden.value : "predeterminado";
    if (opcionOrden === "menor-precio") {
        resultado.sort((a, b) => a.precio - b.precio);
    } else if (opcionOrden === "mayor-precio") {
        resultado.sort((a, b) => b.precio - a.precio);
    } else if (opcionOrden === "alfabetico") {
        resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    mostrarPerfumes(resultado);
}

/* ==========================
   FUNCIÓN VISTA INTERNA (CORREGIDA CON TUS CLASES CSS NUEVAS)
========================== */
function verDetalles(nombrePerfume) {
    const perfume = perfumes.find(p => p.nombre === nombrePerfume);
    
    if (perfume && vistaCatalogo && vistaProductoInterno) {
        const esDulce = perfume.aroma.toLowerCase().includes("dulce") || perfume.aroma.toLowerCase().includes("gourmand") || perfume.aroma.toLowerCase().includes("vainilla");
        
        const notasSalida = esDulce ? "Canela, Manzana, Bergamota, Notas Orientales" : "Limón, Menta, Pimienta Negra, Cardamomo";
        const notasCorazon = esDulce ? "Praliné, Dátiles, Cacao, Flores Blancas" : "Lavanda, Notas Marinas, Palo Santo, Canela";
        const notasFondo = esDulce ? "Vainilla de Madagascar, Ámbar, Haba Tonka, Mirra" : "Maderas Nobles, Almizcle, Cuero Fino, Abedul";
        const duracion = esDulce ? "8 a 12 horas (Alta fijación)" : "6 a 9 horas (Estela Moderada)";
        const usoIdeal = esDulce ? "Noche, Eventos Especiales, Climas Fríos" : "Uso Diario, Oficina, Climas Cálidos y Templados";

        // CORRECCIÓN RADICAL: Inyectamos usando la arquitectura exacta de clases de tu nuevo CSS
        vistaProductoInterno.innerHTML = `
            <div class="interna-wrap">
                <button class="btn-volver" onclick="volverAlCatalogo()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="vertical-align:middle; margin-right:4px;"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                    Volver al catálogo
                </button>

                <div class="interna-grid">
                    <div class="interna-media">
                        <span class="interna-badge-img">${perfume.badge}</span>
                        <img src="${perfume.imagen}" alt="${perfume.nombre}">
                    </div>

                    <div class="interna-info">
                        <span class="interna-marca-label">${perfume.marca}</span>
                        <h2>${perfume.nombre}</h2>
                        <div class="interna-precio">$${perfume.precio.toLocaleString()}</div>
                        
                        <p class="interna-desc">
                            ${perfume.descripcion} Este perfume importado destaca por su excelente fijación en piel y una estela imponente que no pasa desapercibida, consolidándose como una de las joyas de la perfumería árabe actual.
                        </p>

                        <div class="ficha">
                            <h3>Ficha Técnica</h3>
                            <div class="ficha-row">
                                <div class="ficha-key">Familia Olfativa</div>
                                <div class="ficha-val">${perfume.aroma}</div>
                            </div>
                            <div class="ficha-row">
                                <div class="ficha-key">Notas de Salida</div>
                                <div class="ficha-val">${notasSalida}</div>
                            </div>
                            <div class="ficha-row">
                                <div class="ficha-key">Notas de Corazón</div>
                                <div class="ficha-val">${notasCorazon}</div>
                            </div>
                            <div class="ficha-row">
                                <div class="ficha-key">Notas de Fondo</div>
                                <div class="ficha-val">${notasFondo}</div>
                            </div>
                            <div class="ficha-row">
                                <div class="ficha-key">Duración Estimada</div>
                                <div class="ficha-val">${duracion}</div>
                            </div>
                            <div class="ficha-row">
                                <div class="ficha-key">Uso Recomendado</div>
                                <div class="ficha-val">${usoIdeal}</div>
                            </div>
                            <div class="ficha-row">
                                <div class="ficha-key">Concentración</div>
                                <div class="ficha-val">Eau de Parfum (EDP)</div>
                            </div>
                        </div>

                        <div class="wsp-section">
                            <h3>¿Querés hacer tu pedido? Coordiná con nosotros:</h3>
                            <div class="wsp-grid">
                                <a href="https://wa.me/549351317202?text=Hola!%20Me%20interesa%20el%20perfume%20${encodeURIComponent(perfume.nombre)}%20con%20Joaquín" target="_blank" class="btn-wsp">
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                                    Joaquín
                                </a>
                                <a href="https://wa.me/5493541526301?text=Hola!%20Me%20interesa%20el%20perfume%20${encodeURIComponent(perfume.nombre)}%20con%20Nico" target="_blank" class="btn-wsp">
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                                    Nico
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        vistaCatalogo.style.display = "none";
        vistaProductoInterno.style.display = "block";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function volverAlCatalogo() {
    if (vistaCatalogo && vistaProductoInterno) {
        vistaProductoInterno.style.display = "none";
        vistaCatalogo.style.display = "block";  
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

/* ==========================
   INTERACTIVIDAD DE COMPONENTES EXTRA (BOTONES, MENÚS, MOBILE)
========================== */
// 1. Botón de Limpiar filtros
const btnLimpiar = document.getElementById("clear-filters");
if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
        const checkboxes = asideFiltros ? asideFiltros.querySelectorAll("input[type='checkbox']") : [];
        checkboxes.forEach(cb => cb.checked = false);
        if (buscador) buscador.value = "";
        aplicarFiltros();
    });
}

// 2. Menú Hamburguesa Mobile
const btnHamburguesa = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
if (btnHamburguesa && navMenu) {
    btnHamburguesa.addEventListener("click", () => {
        btnHamburguesa.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

// 3. Menú de Filtros Lateral Flotante en Mobile
const btnToggleFiltrosMobile = document.getElementById("filter-toggle-mobile");
if (btnToggleFiltrosMobile && asideFiltros) {
    // Creamos dinámicamente un overlay oscuro de fondo si no existe
    let overlay = document.querySelector(".sidebar-overlay");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = "sidebar-overlay";
        document.body.appendChild(overlay);
    }

    btnToggleFiltrosMobile.addEventListener("click", () => {
        asideFiltros.classList.toggle("sidebar-open");
        overlay.classList.toggle("visible");
    });

    overlay.addEventListener("click", () => {
        asideFiltros.classList.remove("sidebar-open");
        overlay.classList.remove("visible");
    });
}

// 4. Filtrado inteligente desde el Menú de Navegación Superior (Nav Bar)
const enlacesNav = document.querySelectorAll("#nav-menu a");
enlacesNav.forEach(enlace => {
    enlace.addEventListener("click", (e) => {
        e.preventDefault();
        const categoria = enlace.getAttribute("data-nav");
        
        // Quitar filtros previos
        const checkboxes = asideFiltros ? asideFiltros.querySelectorAll("input[type='checkbox']") : [];
        checkboxes.forEach(cb => cb.checked = false);
        if (buscador) buscador.value = "";

        // Cerrar menú mobile si estaba abierto
        if (btnHamburguesa) btnHamburguesa.classList.remove("active");
        if (navMenu) navMenu.classList.remove("active");

        if (categoria === "inicio") {
            mostrarPerfumes(perfumes);
        } else if (categoria === "arabes") {
            // Muestra marcas árabes conocidas
            const filtrados = perfumes.filter(p => ["lattafa", "afnan", "armaf", "rasasi", "al haramain"].includes(p.marca.toLowerCase()));
            mostrarPerfumes(filtrados);
        } else if (categoria === "masc") {
            const filtrados = perfumes.filter(p => ["afnan 9pm", "lattafa asad", "club de nuit intense", "turathi blue", "detour noir"].includes(p.nombre.toLowerCase()));
            mostrarPerfumes(filtrados);
        } else if (categoria === "fem") {
            const filtrados = perfumes.filter(p => ["nebras"].includes(p.nombre.toLowerCase()));
            mostrarPerfumes(filtrados);
        } else if (categoria === "unisex") {
            const filtrados = perfumes.filter(p => ["lattafa khamrah", "honor & glory", "rasasi hawas", "vintage radio"].includes(p.nombre.toLowerCase()));
            mostrarPerfumes(filtrados);
        } else if (categoria === "top") {
            const filtrados = perfumes.filter(p => p.badge.includes("Top") || p.badge.includes("Popular"));
            mostrarPerfumes(filtrados);
        } else if (categoria === "new") {
            const filtrados = perfumes.filter(p => p.badge.includes("Nuevo"));
            mostrarPerfumes(filtrados);
        }

        // Scroll suave al catálogo
        const sectionProductos = document.getElementById("productos");
        if (sectionProductos) sectionProductos.scrollIntoView({ behavior: 'smooth' });
    });
});

/* ==========================
   LISTENERS CENTRALES
========================== */
if (buscador) buscador.addEventListener("input", aplicarFiltros);
if (selectorOrden) selectorOrden.addEventListener("change", aplicarFiltros);
if (asideFiltros) asideFiltros.addEventListener("change", aplicarFiltros);

// Carga Inicial Eficiente
mostrarPerfumes(perfumes);