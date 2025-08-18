document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');

    // --- RENDERIZADO DE VISTAS ---

    const renderCatalog = () => {
        appContainer.innerHTML = `
            <div class="page-header text-center">
                <h1>Catálogo de Cursos</h1>
                <p class="lead text-muted">Seleccione un curso para comenzar su aprendizaje.</p>
            </div>
            <div class="course-grid">
                ${lmsData.courses.map(course => `
                    <div class="course-card" onclick="renderPlayer(${course.id})">
                        <div class="card-banner"><i class="bi ${course.icon}"></i></div>
                        <div class="card-content">
                            <h5>${course.title}</h5>
                            <p class="text-muted small">${course.description}</p>
                            <div class="card-meta">
                                <span><i class="bi bi-clock-fill me-2"></i>${course.duration}</span>
                                <span><i class="bi bi-list-ul me-2"></i>${course.lessons.length} Lecciones</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    };

    const renderPlayer = (courseId) => {
        const course = lmsData.courses.find(c => c.id === courseId);
        if (!course) {
            renderCatalog();
            return;
        }

        appContainer.innerHTML = `
            <div class="page-header">
                <a href="#" id="back-to-catalog" class="text-muted"><i class="bi bi-arrow-left"></i> Volver al catálogo</a>
                <h1 class="mt-3">${course.title}</h1>
            </div>
            <div class="player-layout">
                <div class="player-main">
                    <div class="video-container">
                        <i class="bi bi-play-circle-fill"></i>
                    </div>
                    <div class="lesson-content mt-4">
                        <h3 id="lesson-title">${course.lessons[0].title}</h3>
                        <p id="lesson-text">${course.lessons[0].content}</p>
                        <button class="btn btn-primary" id="complete-lesson-btn">Marcar como completada</button>
                    </div>
                </div>
                <div class="player-sidebar">
                    <div class="curriculum">
                        <h5>Contenido del Curso</h5>
                        <div id="lesson-list">
                            ${course.lessons.map((lesson, index) => `
                                <div class="lesson-item ${index === 0 ? 'active' : ''}" data-lesson-index="${index}">
                                    <span class="icon"><i class="bi bi-play-circle"></i></span>
                                    <span>${lesson.title}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        let currentLessonIndex = 0;

        const lessonItems = document.querySelectorAll('.lesson-item');
        const lessonTitle = document.getElementById('lesson-title');
        const lessonText = document.getElementById('lesson-text');

        const updateLessonView = (index) => {
            currentLessonIndex = index;
            lessonItems.forEach((item, i) => item.classList.toggle('active', i === index));
            lessonTitle.textContent = course.lessons[index].title;
            lessonText.textContent = course.lessons[index].content;
        };

        lessonItems.forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.lessonIndex);
                updateLessonView(index);
            });
        });

        document.getElementById('complete-lesson-btn').addEventListener('click', () => {
            if (currentLessonIndex < course.lessons.length - 1) {
                updateLessonView(currentLessonIndex + 1);
            } else {
                renderCertificate(course);
            }
        });

        document.getElementById('back-to-catalog').addEventListener('click', (e) => {
            e.preventDefault();
            renderCatalog();
        });
    };

    const renderCertificate = (course) => {
        const modal = document.createElement('div');
        modal.className = 'certificate-modal-backdrop';
        modal.innerHTML = `
            <div class="certificate-modal-content">
                <div class="certificate-container">
                    <p class="text-muted">Lex Sentia Consultores certifica a:</p>
                    <h3 class="certificate-user-name">Ana López</h3>
                    <p>Por haber completado satisfactoriamente el curso:</p>
                    <h2>${course.title}</h2>
                    <div class="certificate-footer">
                        <span>Fecha: 18/08/2025</span>
                        <img src="../img/logo.png" alt="Lex Sentia" style="height: 30px;">
                        <span>ID de Certificado: LS-2025-${course.id}</span>
                    </div>
                </div>
                <div class="text-center mt-4">
                    <button class="btn btn-primary" id="close-certificate-btn">Cerrar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('close-certificate-btn').addEventListener('click', () => {
            document.body.removeChild(modal);
            renderCatalog();
        });
    };

    // --- INICIALIZACIÓN ---
    renderCatalog();
});