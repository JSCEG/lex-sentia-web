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
});
