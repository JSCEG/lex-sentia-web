document.addEventListener('DOMContentLoaded', () => {

    const views = {
        dashboard: document.getElementById('dashboard-view'),
        obligations: document.getElementById('obligations-view'),
        laws: document.getElementById('laws-view'),
        documents: document.getElementById('documents-view'),
        reports: document.getElementById('reports-view'),
    };

    const contentArea = document.getElementById('content-area');
    const viewTitle = document.getElementById('view-title');
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');

    // --- RENDERIZADO DE VISTAS ---

    const renderDashboard = () => {
        const summary = mockData.summary;
        contentArea.innerHTML = `
            <div class="row g-4 mb-4">
                <div class="col-md-6 col-lg-3">
                    <div class="summary-card">
                        <div class="icon" style="background-color: #fef9c3;"><i class="bi bi-list-check" style="color: #854d0e;"></i></div>
                        <div>
                            <div class="value">${summary.obligationsPending}</div>
                            <div class="label">Obligaciones Pendientes</div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="summary-card">
                        <div class="icon" style="background-color: #e0e7ff;"><i class="bi bi-bank" style="color: #3730a3;"></i></div>
                        <div>
                            <div class="value">${summary.lawsInReview}</div>
                            <div class="label">Leyes en Revisión</div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="summary-card">
                        <div class="icon" style="background-color: #fee2e2;"><i class="bi bi-file-earmark-excel-fill" style="color: #991b1b;"></i></div>
                        <div>
                            <div class="value">${summary.documentsOverdue}</div>
                            <div class="label">Documentos Vencidos</div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-lg-3">
                    <div class="summary-card">
                        <div class="icon" style="background-color: #dcfce7;"><i class="bi bi-shield-check" style="color: #166534;"></i></div>
                        <div>
                            <div class="value">${summary.complianceScore}%</div>
                            <div class="label">Nivel de Cumplimiento</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="chart-container h-100">
                        <canvas id="compliance-chart"></canvas>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="chart-container h-100">
                        <canvas id="status-chart"></canvas>
                    </div>
                </div>
            </div>
            <div class="map-container" id="compliance-map"></div>
        `;
        renderComplianceChart();
        renderStatusChart();
        renderComplianceMap();
    };

    const renderObligations = () => {
        const obligations = mockData.obligations;
        contentArea.innerHTML = `
            <div class="table-container">
                <div class="filter-controls">
                    <input type="text" class="form-control" placeholder="Buscar obligación...">
                    <select class="form-select" id="status-filter">
                        <option value="all">Todos los estados</option>
                        <option value="Pendiente">Pendiente</option>
                        <option value="Completado">Completado</option>
                        <option value="Vencido">Vencido</option>
                    </select>
                </div>
                <table class="table">
                    <thead>
                        <tr>
                            <th>Título</th>
                            <th>Categoría</th>
                            <th>Vencimiento</th>
                            <th>Prioridad</th>
                            <th>Estado</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody id="obligations-table-body">
                        ${obligations.map(ob => `
                            <tr data-status="${ob.status}">
                                <td>${ob.title}</td>
                                <td>${ob.category}</td>
                                <td>${ob.dueDate}</td>
                                <td>${ob.priority}</td>
                                <td><span class="status-badge ${getBadgeClass(ob.status)}">${ob.status}</span></td>
                                <td>
                                    ${ob.status !== 'Completado' ? `<button class="btn btn-sm btn-outline-primary" onclick="markAsCompleted(${ob.id})">Completar</button>` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        document.getElementById('status-filter').addEventListener('change', (e) => {
            const filterValue = e.target.value;
            document.querySelectorAll('#obligations-table-body tr').forEach(row => {
                if (filterValue === 'all' || row.dataset.status === filterValue) {
                    row.style.display = 'table-row';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    };

    const renderLaws = () => {
        const laws = mockData.laws;
        contentArea.innerHTML = `
            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr><th>Título</th><th>Jurisdicción</th><th>Última Actualización</th><th>Estado</th></tr>
                    </thead>
                    <tbody>
                        ${laws.map(law => `
                            <tr>
                                <td>${law.title}</td>
                                <td>${law.jurisdiction}</td>
                                <td>${law.lastUpdated}</td>
                                <td><span class="status-badge ${law.status === 'Vigente' ? 'status-completed' : 'status-pending'}">${law.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    };

    const renderDocuments = () => {
        const documents = mockData.documents;
        contentArea.innerHTML = `
            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr><th>Título</th><th>Categoría</th><th>Fecha de Carga</th><th>Acción</th></tr>
                    </thead>
                    <tbody>
                        ${documents.map(doc => `
                            <tr>
                                <td><i class="bi bi-file-earmark-text me-2"></i>${doc.title}</td>
                                <td>${doc.category}</td>
                                <td>${doc.uploadDate}</td>
                                <td><button class="btn btn-sm btn-outline-primary">Descargar</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    };

    const renderReports = () => {
        contentArea.innerHTML = `
            <div class="chart-container">
                <h3>Generar Reporte de Cumplimiento</h3>
                <p>Seleccione el rango de fechas y el tipo de reporte que desea generar.</p>
                <div class="row g-3 mb-4">
                    <div class="col-md-4"><input type="date" class="form-control" id="report-start-date"></div>
                    <div class="col-md-4"><input type="date" class="form-control" id="report-end-date"></div>
                    <div class="col-md-4"><button class="btn btn-primary w-100" id="generate-report-btn">Generar Reporte</button></div>
                </div>
                <div id="report-output"></div>
            </div>
        `;

        document.getElementById('generate-report-btn').addEventListener('click', () => {
            const reportOutput = document.getElementById('report-output');
            const completedCount = mockData.obligations.filter(o => o.status === 'Completado').length;
            const totalCount = mockData.obligations.length;
            const complianceRate = ((completedCount / totalCount) * 100).toFixed(0);

            reportOutput.innerHTML = `
                <div class="report-container">
                    <div class="report-header">
                        <img src="../img/logo.png" alt="Lex Sentia" style="height: 40px; margin-bottom: 1rem;">
                        <h4>Reporte de Cumplimiento</h4>
                        <p class="text-muted">Periodo: 01/01/2025 - 31/08/2025</p>
                    </div>
                    <div class="row g-4 mb-4">
                        <div class="col-md-4">
                            <div class="report-kpi">
                                <div class="value">${totalCount}</div>
                                <div class="label">Obligaciones Gestionadas</div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="report-kpi">
                                <div class="value">${completedCount}</div>
                                <div class="label">Completadas a Tiempo</div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="report-kpi">
                                <div class="value">${complianceRate}%</div>
                                <div class="label">Tasa de Cumplimiento</div>
                            </div>
                        </div>
                    </div>
                    <h5>Detalle de Obligaciones</h5>
                    <table class="table">
                        <thead>
                            <tr><th>Obligación</th><th>Categoría</th><th>Estado</th><th>Fecha de Cierre</th></tr>
                        </thead>
                        <tbody>
                            ${mockData.obligations.slice(0, 4).map(ob => `
                                <tr>
                                    <td>${ob.title}</td>
                                    <td>${ob.category}</td>
                                    <td><span class="status-badge ${getBadgeClass(ob.status)}">${ob.status}</span></td>
                                    <td>${ob.status === 'Completado' ? ob.dueDate : 'N/A'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        });
    };

    // --- LÓGICA DE NAVEGACIÓN ---

    const navigateTo = (view) => {
        viewTitle.textContent = view.charAt(0).toUpperCase() + view.slice(1);
        
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.view === view);
        });

        switch (view) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'obligations':
                renderObligations();
                break;
            case 'laws':
                renderLaws();
                break;
            case 'documents':
                renderDocuments();
                break;
            case 'reports':
                renderReports();
                break;
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = e.currentTarget.dataset.view;
            navigateTo(view);
        });
    });

    // --- FUNCIONALIDAD ADICIONAL ---

    window.markAsCompleted = (id) => {
        const obligation = mockData.obligations.find(ob => ob.id === id);
        if (obligation) {
            obligation.status = 'Completado';
            renderObligations(); // Re-render a vista
        }
    };

    const getBadgeClass = (status) => {
        switch (status) {
            case 'Completado': return 'status-completed';
            case 'Pendiente': return 'status-pending';
            case 'Vencido': return 'status-overdue';
            default: return '';
        }
    };

    const renderComplianceChart = () => {
        const ctx = document.getElementById('compliance-chart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: mockData.complianceChart.labels,
                datasets: [{
                    label: 'Nivel de Cumplimiento',
                    data: mockData.complianceChart.data,
                    borderColor: '#84cc16',
                    backgroundColor: 'rgba(132, 204, 22, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    };

    const renderStatusChart = () => {
        const statusCounts = mockData.obligations.reduce((acc, ob) => {
            acc[ob.status] = (acc[ob.status] || 0) + 1;
            return acc;
        }, {});

        const ctx = document.getElementById('status-chart').getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(statusCounts),
                datasets: [{
                    label: 'Obligaciones por Estado',
                    data: Object.values(statusCounts),
                    backgroundColor: [
                        '#fef9c3', // Pendiente
                        '#dcfce7', // Completado
                        '#fee2e2'  // Vencido
                    ],
                    borderColor: [
                        '#fef9c3',
                        '#dcfce7',
                        '#fee2e2'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Obligaciones por Estado'
                    }
                }
            }
        });
    };

    const renderComplianceMap = () => {
        const map = L.map('compliance-map').setView([25, -30], 2);
        L.maptilerLayer({
            apiKey: 'YOUR_MAPTILER_API_KEY', // Reemplazar con tu clave de API de MapTiler
            style: L.MaptilerStyle.STREET, 
        }).addTo(map);

        mockData.locations.forEach(loc => {
            let color = '#166534'; // Verde (bueno)
            if (loc.compliance < 90) color = '#f59e0b'; // Amarillo (regular)
            if (loc.compliance < 75) color = '#991b1b'; // Rojo (malo)

            L.circleMarker(loc.coords, { 
                radius: 10, 
                fillColor: color, 
                color: '#fff', 
                weight: 2, 
                opacity: 1, 
                fillOpacity: 0.8 
            })
            .addTo(map)
            .bindPopup(`<b>${loc.name}</b><br>Cumplimiento: ${loc.compliance}%`);
        });
    };
    
    // --- NOTIFICACIONES ---
    const notificationsBtn = document.getElementById('notifications-btn');
    const notificationsDropdown = document.getElementById('notifications-dropdown');
    const notificationCount = document.getElementById('notification-count');

    const unreadAlerts = mockData.alerts.filter(a => !a.read).length;
    notificationCount.textContent = unreadAlerts;
    if(unreadAlerts > 0) notificationCount.style.display = 'flex';

    notificationsDropdown.innerHTML = mockData.alerts.map(alert => `
        <div class="notification-item">
            <p class="mb-1">${alert.text}</p>
            <small>${alert.time}</small>
        </div>
    `).join('');

    notificationsBtn.addEventListener('click', () => {
        notificationsDropdown.classList.toggle('show');
    });

    // --- INICIALIZACIÓN ---
    navigateTo('dashboard');
});