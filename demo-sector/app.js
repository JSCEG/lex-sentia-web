document.addEventListener('DOMContentLoaded', () => {
    const sectorSelectionDiv = document.getElementById('sector-selection');
    const sectorProfileDiv = document.getElementById('sector-profile');
    const appContainer = document.getElementById('app-container');

    // Renderiza las tarjetas de selección de sector
    const renderSectorSelection = () => {
        sectorSelectionDiv.innerHTML = sectorData.sectors.map(sector => `
            <div class="sector-card" data-id="${sector.id}">
                <div class="sector-icon"><i class="bi ${sector.icon}"></i></div>
                <h5>${sector.name}</h5>
                <p>${sector.tagline}</p>
            </div>
        `).join('');

        // Añade listeners a las tarjetas
        document.querySelectorAll('.sector-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const sectorId = e.currentTarget.dataset.id;
                renderSectorProfile(sectorId);
            });
        });
    };

    // Renderiza el perfil detallado de un sector
    const renderSectorProfile = (sectorId) => {
        const sector = sectorData.sectors.find(s => s.id === sectorId);
        if (!sector) {
            sectorProfileDiv.style.display = 'none';
            sectorSelectionDiv.style.display = 'grid';
            return;
        }

        sectorProfileDiv.innerHTML = `
            <div class="sector-profile-header">
                <img src="${sector.image}" alt="${sector.name}" class="img-fluid rounded-3 mb-3">
                <h2>Consultoría Especializada para el ${sector.name}</h2>
                <p class="lead text-muted">${sector.tagline}</p>
            </div>

            <div class="sector-section">
                <h3>Desafíos Clave del Sector</h3>
                <ul>
                    ${sector.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                </ul>
            </div>

            <div class="sector-section">
                <h3>Nuestras Soluciones Adaptadas</h3>
                <ul>
                    ${sector.solutions.map(solution => `<li>${solution}</li>`).join('')}
                </ul>
            </div>

            <div class="sector-section">
                <h3>Caso de Éxito en el Sector</h3>
                <div class="sector-testimonial">
                    <h5>${sector.successStory.title}</h5>
                    <p>${sector.successStory.description}</p>
                </div>
            </div>

            <div class="sector-section">
                <h3>Testimonio del Sector</h3>
                <div class="sector-testimonial">
                    <p>"${sector.testimonial.quote}"</p>
                    <span class="author">- ${sector.testimonial.author}</span>
                </div>
            </div>

            <div class="text-center mt-4">
                <a href="../index.html#contacto" class="btn btn-primary btn-lg">Solicitar Diagnóstico Gratuito para su Sector</a>
                <button id="back-to-sectors" class="btn btn-outline-primary btn-lg ms-3">Volver a Sectores</button>
            </div>
        `;

        sectorSelectionDiv.style.display = 'none';
        sectorProfileDiv.style.display = 'block';

        document.getElementById('back-to-sectors').addEventListener('click', () => {
            sectorProfileDiv.style.display = 'none';
            sectorSelectionDiv.style.display = 'grid';
        });
    };

    // Inicialización: Renderiza la selección de sectores al cargar la página
    renderSectorSelection();
});