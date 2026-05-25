document.addEventListener('DOMContentLoaded', function () {
    
    // --- GRÁFICO 1: FREQUÊNCIA VS ESTRESSE ---
    const ctxFreq = document.getElementById('chartFrequenciaEstresse').getContext('2d');
    new Chart(ctxFreq, {
        type: 'bar',
        data: {
            labels: ['Frequência Regular', 'Sentem Menos Estresse'],
            datasets: [
                {
                    label: 'Sim',
                    data: [81, 75], // Dados das seções de frequência (pág 4) e estresse (pág 5)
                    backgroundColor: '#1b4d3e',
                    borderWidth: 1
                },
                {
                    label: 'Não',
                    data: [17, 23],
                    backgroundColor: '#b22222',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: { display: true, text: 'Nº de Respondentes' }
                }
            }
        }
    });

    // --- GRÁFICO 2: PREFERÊNCIA DE ATIVIDADES ---
    const ctxAct = document.getElementById('chartAtividades').getContext('2d');
    new Chart(ctxAct, {
        type: 'doughnut',
        data: {
            labels: [
                'Acampamentos (32,7%)', 
                'Trilhas (23,5%)', 
                'Jogos (17,3%)', 
                'Atividades Sociais (14,3%)', 
                'Oficinas (7,1%)', 
                'Esportes (5,1%)'
            ], // Dados exatos da pág 10 do PDF
            datasets: [{
                data: [32, 23, 17, 14, 7, 5],
                backgroundColor: [
                    '#1b4d3e', // Verde escuro
                    '#8b5a2b', // Marrom trilha
                    '#2196f3', // Azul jogos
                    '#9c27b0', // Roxo social
                    '#ff9800', // Laranja oficinas
                    '#f4c430'  // Amarelo esportes
                ],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { boxWidth: 15 }
                }
            }
        }
    });
});