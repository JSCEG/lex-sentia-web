document.addEventListener('DOMContentLoaded', function () {

    // Inicializar AOS (Animate on Scroll)
    AOS.init({ duration: 800, easing: 'ease-in-out', once: true, mirror: false });

    // Lógica para el Navbar
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // --- INICIALIZACIÓN DEL MAPA LEAFLET ---
    const initLeafletMap = () => {
        const mapDom = document.getElementById('leaflet-map');
        if (!mapDom) { return; }

        if (mapDom._leaflet_id) { return; }

        // 1. Definir los límites de México para no poder alejar el mapa
        const mexicoBounds = L.latLngBounds(
            L.latLng(14.5, -118.5), // Suroeste
            L.latLng(32.7, -86.7)  // Noreste
        );

        // 2. Opciones del mapa: zoom min/max y límites fijos
        const mapOptions = {
            center: [23.6345, -102.5528],
            zoom: 5,
            minZoom: 5,
            maxZoom: 12,
            maxBounds: mexicoBounds,
            maxBoundsViscosity: 1.0
        };

        const map = L.map('leaflet-map', mapOptions);

        // 3. Usar el mapa base de Maptiler con el estilo "Winter"
        const key = 'jAAFQsMBZ9a6VIm2dCwg';
        L.maptiler.maptilerLayer({
            apiKey: key,
            style: "winter-v2",
        }).addTo(map);

        const successCases = [
            { lat: 19.4326, lng: -99.1332, sector: 'Financiero', city: 'Ciudad de México', risk: 'Fraude Corporativo', result: 'Ahorro de $12M MXN' },
            { lat: 20.6597, lng: -103.3496, sector: 'Tecnología', city: 'Guadalajara', risk: 'Fuga de Datos Críticos', result: 'Continuidad operativa asegurada' },
            { lat: 25.6866, lng: -100.3161, sector: 'Industrial', city: 'Monterrey', risk: 'Incumplimiento Normativo', result: 'Licencia de operación renovada' },
            { lat: 19.1738, lng: -96.1342, sector: 'Energético', city: 'Veracruz', risk: 'Sanción Ambiental', result: 'Multa de $4.5M evitada' },
            { lat: 21.1619, lng: -86.8515, sector: 'Turismo', city: 'Cancún', risk: 'Lavado de Dinero', result: 'Exoneración de directivos' },
            { lat: 28.6353, lng: -106.0889, sector: 'Minero', city: 'Chihuahua', risk: 'Conflicto Laboral', result: 'Acuerdo favorable' },
            { lat: 29.0729, lng: -110.9559, sector: 'Agrícola', city: 'Hermosillo', risk: 'Disputa de Tierras', result: 'Resolución de propiedad' },
            { lat: 16.7500, lng: -93.1167, sector: 'Gubernamental', city: 'Tuxtla Gutiérrez', risk: 'Auditoría Fallida', result: 'Cumplimiento regulatorio logrado' },
            { lat: 22.1565, lng: -100.9855, sector: 'Retail', city: 'San Luis Potosí', risk: 'Robo Interno', result: 'Recuperación de activos de $2M' },
            { lat: 17.0654, lng: -96.7236, sector: 'Cultural', city: 'Oaxaca', risk: 'Protección de Patrimonio', result: 'Blindaje legal de activos' },
            { lat: 22.7709, lng: -102.5833, sector: 'Logística', city: 'Zacatecas', risk: 'Interrupción de Cadena', result: 'Continuidad garantizada' },
            { lat: 32.5149, lng: -117.0382, sector: 'Manufactura', city: 'Tijuana', risk: 'Violación de Patentes', result: 'Defensa de propiedad intelectual' },
            { lat: 19.0414, lng: -98.2062, sector: 'Educativo', city: 'Puebla', risk: 'Acoso Laboral', result: 'Implementación de protocolo 0-Tolerancia' },
            { lat: 20.9674, lng: -89.5926, sector: 'Inmobiliario', city: 'Mérida', risk: 'Fraude en Transacciones', result: 'Transacciones seguras implementadas' },
            { lat: 23.2494, lng: -106.4244, sector: 'Pesquero', city: 'Mazatlán', risk: 'Regulación de Exportación', result: 'Certificación internacional obtenida' }
        ];

        const sectorColors = {
            'Financiero': 'blue',
            'Tecnología': 'violet',
            'Industrial': 'orange',
            'Energético': 'green',
            'Turismo': 'red',
            'Minero': 'grey',
            'Agrícola': 'green',
            'Gubernamental': 'blue',
            'Retail': 'violet',
            'Cultural': 'red',
            'Logística': 'black',
            'Manufactura': 'orange',
            'Educativo': 'blue',
            'Inmobiliario': 'red',
            'Pesquero': 'green'
        };

        successCases.forEach(c => {
            const icon = L.icon({
                iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${sectorColors[c.sector]}.png`,
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41]
            });

            const popupContent = `
                <h6><span class="badge bg-primary">${c.sector}</span> ${c.city}</h6>
                <p><strong>Riesgo:</strong> ${c.risk}</p>
                <p><strong>Resultado:</strong> ${c.result}</p>
            `;

            L.marker([c.lat, c.lng], { icon: icon }).addTo(map)
                .bindPopup(popupContent);
        });
    };

    // --- GRÁFICOS ECHARTS ---
    const initChart = (elementId, optionFactory) => {
        const chartDom = document.getElementById(elementId);
        if (!chartDom) { return; }
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                const myChart = echarts.init(chartDom);
                const option = optionFactory();
                myChart.setOption(option);
                window.addEventListener('resize', myChart.resize);
                observer.disconnect();
            }
        }, { threshold: 0.1 });
        observer.observe(chartDom);
    };

    // --- DEFINICIONES DE GRÁFICOS ---
    const getBarChartOptions = () => ({ title: { text: 'Reducción de Riesgos por Sector', left: 'center', textStyle: { fontWeight: 'bold' } }, tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } }, grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true }, xAxis: { type: 'value', boundaryGap: [0, 0.01] }, yAxis: { type: 'category', data: ['Energía', 'Financiero', 'Salud', 'Tecnología', 'Retail', 'Gobierno'], axisLabel: { fontWeight: 'bold' } }, series: [{ name: 'Reducción de Riesgos (%)', type: 'bar', data: [87, 75, 68, 92, 65, 58], itemStyle: { color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [{ offset: 0, color: '#3B82F6' }, { offset: 1, color: '#1E3A8A' }]), borderRadius: [0, 5, 5, 0] }, label: { show: true, position: 'right', formatter: '{c}%' } }] });
    const getPieChartOptions = () => ({ title: { text: 'Distribución de Tipos de Riesgo', left: 'center', textStyle: { fontWeight: 'bold' } }, tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' }, legend: { orient: 'vertical', left: 10, top: '15%' }, series: [{ name: 'Tipo de Riesgo', type: 'pie', radius: ['45%', '70%'], avoidLabelOverlap: false, label: { show: false, position: 'center' }, emphasis: { label: { show: true, fontSize: '20', fontWeight: 'bold' } }, data: [{ value: 335, name: 'Operacional' }, { value: 310, name: 'Financiero' }, { value: 234, name: 'Legal' }, { value: 135, name: 'Reputacional' }, { value: 450, name: 'Ciberseguridad' }], itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 } }] });
    const getGaugeRoiOptions = () => ({ series: [{ type: 'gauge', startAngle: 180, endAngle: 0, min: 0, max: 300, splitNumber: 6, itemStyle: { color: '#10B981' }, progress: { show: true, width: 18 }, axisLine: { lineHeight: 18, lineStyle: { width: 18 } }, axisTick: { distance: -25, length: 5 }, splitLine: { distance: -30, length: 10 }, axisLabel: { distance: 5 }, detail: { valueAnimation: true, formatter: '{value}%', fontSize: 30 }, title: { offsetCenter: [0, '60%'], fontSize: 16, fontWeight: 'bold', color: '#1f2937' }, data: [{ value: 240, name: 'Retorno de Inversión' }] }] });
    const getLiquidReductionOptions = () => ({ series: [{ type: 'liquidFill', data: [0.75], color: ['#3B82F6'], name: 'Reducción de Sanciones', label: { formatter: '{a}\n{c}%', fontSize: 20, fontWeight: 'bold' }, shape: 'container', outline: { show: false }, backgroundStyle: { color: '#f0f0f0' } }] });
    const getPieIncumplimientoOptions = () => ({ title: { text: 'Incumplimientos Detectados', left: 'center', top: 5, textStyle: { fontSize: 14, fontWeight: 'bold' } }, tooltip: { trigger: 'item' }, series: [{ type: 'pie', radius: ['50%', '70%'], avoidLabelOverlap: false, label: { show: false }, emphasis: { label: { show: true, fontSize: '18', fontWeight: 'bold' } }, data: [{ value: 58, name: 'Incumplimiento' }, { value: 42, name: 'Cumplimiento' }], itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 } }] });
    const getBarMultasOptions = () => ({ title: { text: 'Multas Promedio (MDD)', left: 'center', top: 5, textStyle: { fontSize: 14, fontWeight: 'bold' } }, grid: { top: '25%', bottom: '20%' }, tooltip: { trigger: 'axis' }, xAxis: { type: 'category', data: ['Hidrocarburos', 'Eléctrico'] }, yAxis: { type: 'value' }, series: [{ type: 'bar', data: [10.4, 7.6], itemStyle: { color: '#1E3A8A' } }] });
    const getBarRespuestaOptions = () => ({ title: { text: 'Tiempo de Respuesta (Días)', left: 'center', top: 5, textStyle: { fontSize: 14, fontWeight: 'bold' } }, grid: { top: '25%', bottom: '20%' }, tooltip: { trigger: 'axis' }, xAxis: { type: 'category', data: ['Con Sistema', 'Sin Sistema'] }, yAxis: { type: 'value' }, series: [{ type: 'bar', data: [18, 20], itemStyle: { color: '#EF4444' } }] });

    // --- INICIALIZACIÓN DE GRÁFICOS Y MAPA ---
    initLeafletMap();
    initChart('echarts-bar-sector', getBarChartOptions);
    initChart('echarts-pie-riesgos', getPieChartOptions);
    initChart('gauge-roi', getGaugeRoiOptions);
    initChart('liquid-reduction', getLiquidReductionOptions);
    initChart('pie-incumplimiento', getPieIncumplimientoOptions);
    initChart('bar-multas', getBarMultasOptions);
    initChart('bar-respuesta', getBarRespuestaOptions);

    // Lógica para el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const submitButton = contactForm.querySelector('button[type="submit"]');
            submitButton.innerHTML = '<i class="bi bi-arrow-repeat"></i> Enviando...';
            submitButton.disabled = true;
            setTimeout(() => {
                submitButton.innerHTML = '<i class="bi bi-check-circle"></i> ¡Enviado con éxito!';
                setTimeout(() => {
                    submitButton.innerHTML = '<i class="bi bi-send me-2"></i> Enviar mensaje';
                    submitButton.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // --- MAPA DE LA SECCIÓN NOSOTROS ---
    const initNosotrosMap = () => {
        const mapDom = document.getElementById('map');
        if (!mapDom) { return; }

        if (mapDom._leaflet_id) { return; }

        // Crear el mapa centrado en México
        const map = L.map('map', {
            center: [19.4326, -99.1332], // Ciudad de México
            zoom: 6,
            minZoom: 5,
            maxZoom: 12,
        });

        // Añadir el layer base
        const key = 'jAAFQsMBZ9a6VIm2dCwg';
        L.maptiler.maptilerLayer({
            apiKey: key,
            style: "winter-v2",
        }).addTo(map);

        // Oficinas y casos de éxito empresariales con IA y automatización
        const casosExito = [
            {
                lat: 19.4326,
                lng: -99.1332,
                empresa: 'Banco Nacional CDMX',
                sector: 'Financiero',
                title: 'IA Anti-Fraude Implementada',
                riesgoMitigado: 'Lavado de dinero y fraude transaccional',
                solucion: 'Sistema de IA para detección automática de patrones sospechosos',
                impacto: '$45M MXN en multas evitadas',
                testimonio: '"La automatización de nuestros procesos de compliance nos permitió detectar un 95% más de transacciones sospechosas." - Director de Riesgos',
                tecnologia: 'Machine Learning + RPA',
                tipo: 'ia-success',
                color: '#8B5CF6' // Morado para IA
            },
            {
                lat: 20.6597,
                lng: -103.3496,
                empresa: 'TechCorp Guadalajara',
                sector: 'Tecnología',
                title: 'Automatización de Compliance GDPR',
                riesgoMitigado: 'Violaciones de privacidad y protección de datos',
                solucion: 'Plataforma automatizada de gestión de consentimientos y derechos ARCO',
                impacto: '99.7% de cumplimiento normativo',
                testimonio: '"Los bots automatizan todo el proceso. Ahora gestionamos 50,000+ solicitudes sin intervención humana." - CTO',
                tecnologia: 'AI Chatbots + Blockchain',
                tipo: 'automation',
                color: '#10B981' // Verde para automatización
            },
            {
                lat: 25.6866,
                lng: -100.3161,
                empresa: 'IndustrialMax Monterrey',
                sector: 'Manufactura',
                title: 'IA Predictiva para Compliance Ambiental',
                riesgoMitigado: 'Sanciones ambientales y paros de producción',
                solucion: 'Sistema predictivo que anticipa incumplimientos ambientales',
                impacto: '87% reducción en incidents compliance',
                testimonio: '"La IA predice problemas antes de que ocurran. Hemos evitado 12 sanciones este año." - Gerente de Sustentabilidad',
                tecnologia: 'IoT + Predictive AI',
                tipo: 'predictive',
                color: '#F59E0B' // Amarillo para predictivo
            },
            {
                lat: 21.1619,
                lng: -86.8515,
                empresa: 'Hotelera Riviera Maya',
                sector: 'Turismo',
                title: 'Compliance Automatizado Multi-jurisdiccional',
                riesgoMitigado: 'Cumplimiento fiscal y laboral internacional',
                solucion: 'Bot de compliance que adapta políticas según jurisdicción del huésped',
                impacto: '100% compliance en 23 países',
                testimonio: '"El sistema automáticamente ajusta nuestras políticas según la nacionalidad del cliente. Es revolucionario." - Directora Legal',
                tecnologia: 'AI Legal Engine + API Integration',
                tipo: 'multi-jurisdiction',
                color: '#EF4444' // Rojo para multi-jurisdicción
            },
            {
                lat: 19.0414,
                lng: -98.2063,
                empresa: 'Pharma Innovation Puebla',
                sector: 'Farmacéutico',
                title: 'IA para Compliance Regulatorio FDA/COFEPRIS',
                riesgoMitigado: 'Rechazos regulatorios y retrasos en aprobaciones',
                solucion: 'Sistema de IA que verifica automáticamente cumplimiento regulatorio en tiempo real',
                impacto: '95% de aprobaciones en primer intento',
                testimonio: '"La IA revisa documentos 100x más rápido que humanos y con 99.8% de precisión." - Director Regulatorio',
                tecnologia: 'NLP + Document AI',
                tipo: 'regulatory-ai',
                color: '#06B6D4' // Cyan para regulatorio
            },
            {
                lat: 19.4285,
                lng: -99.1277,
                empresa: 'Oficina Central Lex Sentia',
                sector: 'Consultoría Legal',
                title: 'Centro de Innovación en Compliance IA',
                riesgoMitigado: 'Desarrollo de soluciones próxima generación',
                solucion: 'Hub de desarrollo de IA aplicada a compliance y automatización legal',
                impacto: '200+ empresas beneficiadas',
                testimonio: '"Desde aquí desarrollamos las soluciones de IA más avanzadas para compliance en LATAM." - CEO Lex Sentia',
                tecnologia: 'R&D Center + AI Lab',
                tipo: 'headquarters',
                color: '#1E3A8A' // Azul principal para sede
            }
        ];

        // Crear marcadores para cada caso de éxito
        casosExito.forEach(caso => {
            // Crear icono personalizado según el tipo
            const iconHtml = caso.tipo === 'headquarters'
                ? `<div style="
                    background: linear-gradient(135deg, ${caso.color}, #3B82F6);
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    border: 4px solid white;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    color: white;
                    font-weight: bold;
                ">🏢</div>`
                : `<div style="
                    background: linear-gradient(135deg, ${caso.color}, #ffffff);
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    border: 3px solid white;
                    box-shadow: 0 3px 12px rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 12px;
                ">🤖</div>`;

            const customIcon = L.divIcon({
                className: 'custom-marker-advanced',
                html: iconHtml,
                iconSize: caso.tipo === 'headquarters' ? [36, 36] : [30, 30],
                iconAnchor: caso.tipo === 'headquarters' ? [18, 18] : [15, 15]
            });

            const marker = L.marker([caso.lat, caso.lng], { icon: customIcon })
                .addTo(map);

            // Popup avanzado con información detallada
            const popupContent = `
                <div class="map-popup-advanced">
                    <div class="popup-header" style="background: linear-gradient(135deg, ${caso.color}, rgba(255,255,255,0.1));">
                        <h6 class="popup-title">${caso.empresa}</h6>
                        <span class="popup-sector">${caso.sector}</span>
                    </div>
                    <div class="popup-content">
                        <div class="popup-solution">
                            <h6 class="solution-title">
                                <i class="bi bi-robot" style="color: ${caso.color};"></i> 
                                ${caso.title}
                            </h6>
                            <p class="solution-description">${caso.solucion}</p>
                        </div>
                        
                        <div class="popup-metrics">
                            <div class="metric-item">
                                <span class="metric-label">Riesgo Mitigado:</span>
                                <span class="metric-value">${caso.riesgoMitigado}</span>
                            </div>
                            <div class="metric-item">
                                <span class="metric-label">Tecnología:</span>
                                <span class="metric-tech">${caso.tecnologia}</span>
                            </div>
                            <div class="metric-impact">
                                <i class="bi bi-graph-up-arrow"></i>
                                <strong>${caso.impacto}</strong>
                            </div>
                        </div>
                        
                        <div class="popup-testimonial">
                            <i class="bi bi-quote"></i>
                            <em>${caso.testimonio}</em>
                        </div>
                        
                        <div class="popup-cta">
                            <a href="#contacto" class="btn-mini" style="background: ${caso.color};">
                                <i class="bi bi-chat-dots"></i> Consultar Solución Similar
                            </a>
                        </div>
                    </div>
                </div>
            `;

            marker.bindPopup(popupContent, {
                maxWidth: 350,
                className: 'custom-popup-advanced'
            });
        });
    };

    // Inicializar el mapa de nosotros
    initNosotrosMap();

    // === FUNCIONALIDADES PROFESIONALES ADICIONALES ===

    // Smooth scrolling mejorado para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Ajuste para navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect mejorado
    let lastScrollTop = 0;
    const mainNavbar = document.getElementById('mainNavbar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Añadir/quitar clase scrolled
        if (scrollTop > 50) {
            mainNavbar.classList.add('scrolled');
        } else {
            mainNavbar.classList.remove('scrolled');
        }

        // Hide/show navbar en scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            mainNavbar.style.transform = 'translateY(-100%)';
        } else {
            mainNavbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
    });

    // Loading states para botones
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#contacto' || this.type === 'submit') {
                this.classList.add('loading');
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 2000);
            }
        });
    });

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-input-group');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const button = this.querySelector('.newsletter-btn');
            const input = this.querySelector('.newsletter-input');

            button.classList.add('loading');
            button.innerHTML = '<i class="bi bi-check-circle"></i> ¡Suscrito!';

            setTimeout(() => {
                button.classList.remove('loading');
                button.innerHTML = '<i class="bi bi-arrow-right"></i> Suscribirse';
                input.value = '';
            }, 3000);
        });
    }

    // Parallax effect suave
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-bg');

        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                // Animar contadores
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observar elementos
    document.querySelectorAll('.service-card, .pricing-card, .testimonial-card, .stat-number').forEach(el => {
        observer.observe(el);
    });

    // Función para animar contadores
    function animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            let displayValue = Math.floor(current);
            if (element.textContent.includes('$')) {
                displayValue = '$' + displayValue.toLocaleString() + 'M';
            } else if (element.textContent.includes('%')) {
                displayValue = displayValue + '%';
            } else if (element.textContent.includes('+')) {
                displayValue = displayValue + '+';
            }

            element.textContent = displayValue;
        }, 16);
    }

    // Mejorar tooltips si Bootstrap está disponible
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // Easter egg: Konami code
    let konamiCode = '';
    const konami = '38384040373937396665';

    document.addEventListener('keydown', (e) => {
        konamiCode += e.keyCode;
        if (konamiCode.length > konami.length) {
            konamiCode = konamiCode.substr(konamiCode.length - konami.length);
        }
        if (konamiCode === konami) {
            // Activar modo "developer"
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 3000);
        }
    });

    // Lazy loading para imágenes
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // Performance: Preload critical resources
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap'
    ];

    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = 'style';
        document.head.appendChild(link);
    });
});
