document.addEventListener('DOMContentLoaded', function () {

    // Inicializar AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Lógica para el Navbar
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- GRÁFICO ECHARTS PARA EL HERO SECTION ---
    const chartDom = document.getElementById('echarts-hero');
    if (chartDom) {
        // Envolvemos la inicialización en un setTimeout para evitar condiciones de carrera.
        // Esto asegura que la librería ECharts esté completamente cargada antes de usarla.
        setTimeout(function() {
            const myChart = echarts.init(chartDom);
            let option;

            // Colores de la marca (obtenidos de styles.css)
            const colorPalette = {
                primary: '#1E3A8A', // Azul profundo
                secondary: '#10B981', // Verde esmeralda
                accent: '#0EA5E9', // Azul cielo
                risk: '#EF4444', // Rojo para riesgo
                riskManaged: '#22C55E', // Verde para gestionado
                textLight: '#f9fafb',
                textDark: '#1f2937'
            };

            const centralNodeName = 'Lex Sentia\nClick para Ordenar';
            const nodes = [{
                id: '0',
                name: centralNodeName,
                symbolSize: 80,
                draggable: false,
                category: 0,
                label: {
                    color: colorPalette.textLight,
                    fontSize: 14,
                    fontWeight: 'bold'
                }
            }];

            const numNodes = 25;
            for (let i = 1; i <= numNodes; i++) {
                nodes.push({
                    id: i.toString(),
                    name: 'Riesgo ' + i,
                    symbolSize: 30 + Math.random() * 20,
                    category: 1, // Categoría de Riesgo
                    label: {
                        show: false
                    }
                });
            }

            const initialLinks = [];

            const graph = {
                nodes: nodes,
                links: initialLinks,
                categories: [{
                    name: 'Lex Sentia',
                    itemStyle: {
                        color: colorPalette.primary
                    }
                }, {
                    name: 'Riesgo',
                    itemStyle: {
                        color: colorPalette.risk
                    }
                }, {
                    name: 'Gestionado',
                    itemStyle: {
                        color: colorPalette.secondary
                    }
                }]
            };

            option = {
                tooltip: {
                    formatter: function (params) {
                        if (params.dataType === 'node' && params.data.id !== '0') {
                            return params.data.category === 1 ? 'Riesgo sin gestionar' : 'Riesgo gestionado';
                        }
                        return null;
                    }
                },
                animationDurationUpdate: 1500,
                animationEasingUpdate: 'quinticInOut',
                series: [{
                    type: 'graph',
                    layout: 'force',
                    force: {
                        repulsion: 200,
                        edgeLength: 120,
                        gravity: 0.1
                    },
                    data: graph.nodes,
                    links: graph.links,
                    categories: graph.categories,
                    roam: true,
                    label: {
                        position: 'right',
                        formatter: '{b}'
                    },
                    lineStyle: {
                        color: 'source',
                        curveness: 0.3
                    },
                    emphasis: {
                        focus: 'adjacency',
                        lineStyle: {
                            width: 10
                        }
                    }
                }]
            };

            myChart.setOption(option);

            let isOrganized = false;
            myChart.on('click', function (params) {
                if (params.dataType === 'node' && params.data.id === '0' && !isOrganized) {
                    isOrganized = true;
                    
                    myChart.setOption({
                        series: [{
                            data: [{
                                id: '0',
                                name: 'Lex Sentia\nEcosistema Protegido',
                                itemStyle: {
                                    color: colorPalette.accent
                                }
                            }]
                        }]
                    });

                    const organizedLinks = [];
                    for (let i = 1; i <= numNodes; i++) {
                        organizedLinks.push({
                            source: '0',
                            target: i.toString()
                        });
                    }

                    const updatedNodes = myChart.getOption().series[0].data;
                    updatedNodes.forEach(node => {
                        if (node.id !== '0') {
                            node.category = 2; // Cambiar a categoría "Gestionado"
                        }
                    });

                    myChart.setOption({
                        series: [{
                            data: updatedNodes,
                            links: organizedLinks,
                            layout: 'force',
                            force: {
                                repulsion: 150,
                                edgeLength: 150,
                                gravity: 0.2
                            }
                        }]
                    });
                }
            });

            window.addEventListener('resize', myChart.resize);
        }, 100); // Retraso de 100ms para asegurar la carga de la librería
    }

    // Lógica para el formulario de contacto (si existe)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            // Aquí se podría añadir una llamada a un servicio de email
            // o simplemente mostrar un mensaje de éxito.
            alert('Gracias por su mensaje. Nos pondremos en contacto con usted en breve.');
            contactForm.reset();
        });
    }
});