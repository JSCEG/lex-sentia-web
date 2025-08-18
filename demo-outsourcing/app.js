document.addEventListener('DOMContentLoaded', () => {
    const communicationFeed = document.getElementById('communication-feed');
    const supportButton = document.getElementById('support-button');
    const supportFeedback = document.getElementById('support-feedback');

    const feedItems = [
        {
            type: 'report',
            icon: 'bi-file-earmark-text',
            meta: 'Hace 10 minutos',
            content: 'Informe Semanal de Riesgos (18/08/2025) ha sido publicado. <a href="#">Ver Informe</a>'
        },
        {
            type: 'alert',
            icon: 'bi-exclamation-triangle',
            meta: 'Hace 2 horas',
            content: 'ALERTA URGENTE: Nueva regulación publicada en el DOF que afecta su sector. Ya estamos analizando el impacto. <a href="#">Ver Análisis Preliminar</a>'
        },
        {
            type: 'update',
            icon: 'bi-check-circle',
            meta: 'Ayer',
            content: 'Se ha completado la actualización de su Política de Privacidad según la nueva normativa.'
        },
        {
            type: 'meeting',
            icon: 'bi-calendar-check',
            meta: 'Hace 2 días',
            content: 'Recordatorio: Nuestra reunión de seguimiento trimestral es este viernes. <a href="#">Ver Agenda</a>'
        },
        {
            type: 'report',
            icon: 'bi-file-earmark-text',
            meta: 'Hace 5 días',
            content: 'Reporte de Auditoría Interna Q2 disponible. <a href="#">Descargar</a>'
        }
    ];

    let feedIndex = 0;

    const addFeedItem = () => {
        if (feedIndex < feedItems.length) {
            const item = feedItems[feedIndex];
            const itemHtml = `
                <div class="feed-item ${item.type}" style="--delay: ${feedIndex * 0.3}s;">
                    <div class="feed-icon"><i class="bi ${item.icon}"></i></div>
                    <div class="feed-content">
                        <div class="meta">${item.meta}</div>
                        <p>${item.content}</p>
                    </div>
                </div>
            `;
            communicationFeed.innerHTML += itemHtml;
            feedIndex++;
            setTimeout(addFeedItem, 1500); // Añadir el siguiente elemento después de 1.5 segundos
        }
    };

    // Iniciar la simulación del feed
    addFeedItem();

    // Manejar el botón de soporte
    supportButton.addEventListener('click', () => {
        supportFeedback.textContent = 'Su solicitud ha sido enviada. Carlos se pondrá en contacto en menos de 2 horas.';
        supportFeedback.style.display = 'block';
        supportButton.disabled = true; // Deshabilitar el botón para evitar múltiples envíos

        // Ocultar el mensaje después de unos segundos y re-habilitar el botón
        setTimeout(() => {
            supportFeedback.style.display = 'none';
            supportButton.disabled = false;
        }, 5000);
    });
});