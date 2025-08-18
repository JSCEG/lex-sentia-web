document.addEventListener('DOMContentLoaded', () => {

    // --- WIDGET 1: BLACKLIST MONITOR ---
    const blacklistMonitor = document.getElementById('blacklist-monitor');
    const logEntries = [
        { time: '10:30:01', level: 'INFO', text: `Verificando Proveedor 'ACME Corp' en lista OFAC...` },
        { time: '10:30:03', level: 'INFO', text: `Resultado: LIMPIO.` },
        { time: '10:30:15', level: 'INFO', text: `Verificando Socio 'Global Trade Inc.' en lista GAFI...` },
        { time: '10:30:17', level: 'ALERT', text: `Coincidencia encontrada para 'Global Trade Inc.'! Generando reporte de riesgo...` },
        { time: '10:30:25', level: 'INFO', text: `Verificando Cliente 'Innovate LLC' en lista PEP...` },
        { time: '10:30:28', level: 'INFO', text: `Resultado: LIMPIO.` },
    ];

    let logIndex = 0;
    const addLogEntry = () => {
        if (logIndex < logEntries.length) {
            const entry = logEntries[logIndex];
            const levelClass = entry.level === 'INFO' ? 'level-info' : 'level-alert';
            blacklistMonitor.innerHTML += `<div class="log-line"><span class="time">[${entry.time}]</span> <span class="${levelClass}">${entry.level}:</span> ${entry.text}</div>`;
            blacklistMonitor.scrollTop = blacklistMonitor.scrollHeight;
            logIndex++;
            setTimeout(addLogEntry, 2000);
        }
    };
    setTimeout(addLogEntry, 1000);

    // --- WIDGET 2: DIGITAL EVIDENCE ---
    const evidenceList = document.getElementById('evidence-list');
    const modalBackdrop = document.getElementById('evidence-modal-backdrop');
    const modalContent = document.getElementById('evidence-modal-content');
    const evidenceData = [
        { id: 1, name: 'Acta_Inspeccion_2025.pdf', hash: 'a1b2c3d4e5f6...x7y8z9', user: 'Ana López', date: '2025-08-18' },
        { id: 2, name: 'Contrato_Proveedor_ACME.docx', hash: 'f6e5d4c3b2a1...z9y8x7', user: 'Sistema', date: '2025-08-17' },
        { id: 3, name: 'Reporte_Auditoria_Q2.pdf', hash: '1a2b3c4d5e6f...7x8y9z', user: 'Carlos Mendoza', date: '2025-07-30' },
    ];

    evidenceList.innerHTML = evidenceData.map(item => `
        <li class="evidence-item" data-id="${item.id}">
            <span class="icon"><i class="bi bi-file-earmark-text"></i></span>
            <span class="name">${item.name}</span>
        </li>
    `).join('');

    evidenceList.addEventListener('click', (e) => {
        const itemElement = e.target.closest('.evidence-item');
        if (itemElement) {
            const itemId = parseInt(itemElement.dataset.id);
            const item = evidenceData.find(d => d.id === itemId);
            modalContent.innerHTML = `
                <div class="widget-header">
                    <i class="bi bi-box-seam"></i>
                    <h5>Detalle de Evidencia</h5>
                </div>
                <div class="widget-body">
                    <p><strong>Archivo:</strong> ${item.name}</p>
                    <p><strong>Subido por:</strong> ${item.user}</p>
                    <p><strong>Fecha:</strong> ${item.date}</p>
                    <p class="mb-1"><strong>Huella Digital (SHA-256):</strong></p>
                    <div class="hash-string">${item.hash}</div>
                    <div class="alert alert-success mt-3"><i class="bi bi-check-circle-fill me-2"></i>Integridad Verificada (Blockchain Timestamp)</div>
                    <button class="btn btn-outline-light mt-3" id="close-modal-btn">Cerrar</button>
                </div>
            `;
            modalBackdrop.style.display = 'flex';
        }
    });

    modalBackdrop.addEventListener('click', (e) => {
        if (e.target.id === 'evidence-modal-backdrop' || e.target.id === 'close-modal-btn') {
            modalBackdrop.style.display = 'none';
        }
    });

    // --- WIDGET 3: LEXBOTAI ---
    const chatWindow = document.getElementById('chat-window');
    const chatInput = document.getElementById('chat-input');
    const botQuestions = [
        { q: '¿Cuál es el estatus de la NOM-035?', a: 'La NOM-035-STPS-2018 se encuentra vigente. Recomiendo realizar la encuesta de clima laboral y la evaluación de riesgos psicosociales antes del final del Q4.' },
        { q: 'Analiza un contrato de riesgo.', a: 'Análisis simulado completado. He detectado 2 cláusulas de alto riesgo (penalizaciones no niveladas, falta de definición de confidencialidad) y 3 de riesgo medio. Recomiendo una revisión legal detallada.' },
        { q: 'Genera una política de protección de datos.', a: 'He generado un borrador de la política basado en la Ley Federal de Protección de Datos. El documento está listo para su revisión y adaptación en la sección de Documentos.' },
    ];

    const addMessage = (message, sender) => {
        const bubble = `<div class="chat-message ${sender}"><div class="message-bubble">${message}</div></div>`;
        chatWindow.innerHTML += bubble;
        chatWindow.scrollTop = chatWindow.scrollHeight;
    };

    const askBot = (question, answer) => {
        addMessage(question, 'user');
        setTimeout(() => addMessage(answer, 'bot'), 1000);
    };

    chatInput.innerHTML = botQuestions.map(q => `<button data-answer="${q.a}">${q.q}</button>`).join('');
    chatInput.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            askBot(e.target.textContent, e.target.dataset.answer);
        }
    });

    // Initial bot message
    setTimeout(() => addMessage('Hola, soy LexBotAI. ¿En qué puedo ayudarte hoy?', 'bot'), 500);
});