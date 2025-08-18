const mockData = {
    user: {
        name: 'Ana López',
        role: 'Oficial de Cumplimiento',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=1'
    },
    summary: {
        obligationsPending: 12,
        lawsInReview: 3,
        documentsOverdue: 2,
        complianceScore: 87
    },
    obligations: [
        {
            id: 1,
            title: 'Declaración Anual de Impuestos',
            dueDate: '2025-09-30',
            status: 'Pendiente',
            priority: 'Alta',
            category: 'Fiscal'
        },
        {
            id: 2,
            title: 'Reporte de Sostenibilidad (ESG)',
            dueDate: '2025-08-25',
            status: 'Pendiente',
            priority: 'Media',
            category: 'Ambiental'
        },
        {
            id: 3,
            title: 'Auditoría Interna de Datos Personales',
            dueDate: '2025-07-15',
            status: 'Completado',
            priority: 'Alta',
            category: 'Protección de Datos'
        },
        {
            id: 4,
            title: 'Capacitación Anti-Lavado de Dinero',
            dueDate: '2025-09-01',
            status: 'Pendiente',
            priority: 'Alta',
            category: 'Financiero'
        },
        {
            id: 5,
            title: 'Actualización de Política de Privacidad',
            dueDate: '2025-06-30',
            status: 'Vencido',
            priority: 'Alta',
            category: 'Protección de Datos'
        },
        {
            id: 6,
            title: 'Verificación de Normas de Seguridad Laboral',
            dueDate: '2025-10-10',
            status: 'Pendiente',
            priority: 'Media',
            category: 'Laboral'
        },
        {
            id: 7,
            title: 'Renovación de Licencia Ambiental',
            dueDate: '2025-05-20',
            status: 'Completado',
            priority: 'Alta',
            category: 'Ambiental'
        }
    ],
    laws: [
        {
            id: 'ley-01',
            title: 'Ley General de Protección de Datos Personales',
            status: 'Vigente',
            lastUpdated: '2024-01-15',
            jurisdiction: 'Federal'
        },
        {
            id: 'ley-02',
            title: 'Ley del Mercado de Valores',
            status: 'En Revisión',
            lastUpdated: '2023-11-05',
            jurisdiction: 'Federal'
        },
        {
            id: 'ley-03',
            title: 'Norma Oficial Mexicana NOM-035-STPS-2018',
            status: 'Vigente',
            lastUpdated: '2018-10-23',
            jurisdiction: 'Federal'
        },
        {
            id: 'ley-04',
            title: 'Ley General del Equilibrio Ecológico y la Protección al Ambiente',
            status: 'Vigente',
            lastUpdated: '2022-06-10',
            jurisdiction: 'Federal'
        }
    ],
    documents: [
        { id: 'doc-1', title: 'Política de Privacidad Interna.pdf', uploadDate: '2025-01-20', category: 'Políticas' },
        { id: 'doc-2', title: 'Reporte Auditoría ISO 27001.docx', uploadDate: '2025-03-10', category: 'Auditorías' },
        { id: 'doc-3', title: 'Acta Constitutiva.pdf', uploadDate: '2022-02-01', category: 'Legal' },
        { id: 'doc-4', title: 'Plan de Continuidad de Negocio.pdf', uploadDate: '2025-05-15', category: 'Estrategia' }
    ],
    alerts: [
        { id: 'al-1', read: false, text: 'La obligación "Declaración Anual" vence en 12 días.', time: 'Hace 1 hora' },
        { id: 'al-2', read: false, text: 'La "Ley del Mercado de Valores" ha sido actualizada.', time: 'Hace 3 horas' },
        { id: 'al-3', read: false, text: 'El documento "Política de Privacidad" está vencido.', time: 'Ayer' },
        { id: 'al-4', read: true, text: 'Se ha completado la auditoría de datos personales.', time: 'Hace 2 días' }
    ],
    complianceChart: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago'],
        data: [75, 78, 82, 80, 85, 88, 86, 87]
    },
    locations: [
        { name: 'México', coords: [19.4326, -99.1332], compliance: 95 },
        { name: 'Colombia', coords: [4.7110, -74.0721], compliance: 82 },
        { name: 'Argentina', coords: [-34.6037, -58.3816], compliance: 75 },
        { name: 'España', coords: [40.4168, -3.7038], compliance: 98 },
        { name: 'Brasil', coords: [-15.8267, -47.9218], compliance: 68 },
        { name: 'Perú', coords: [-12.0464, -77.0428], compliance: 88 }
    ]
};