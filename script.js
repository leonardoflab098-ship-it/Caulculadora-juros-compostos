document.getElementById('calcular-btn').addEventListener('click', function() {
    const capitalInicial = parseFloat(document.getElementById('capital-inicial').value);
    const aporteMensal = parseFloat(document.getElementById('aporte-mensal').value);
    const taxaJurosAnual = parseFloat(document.getElementById('taxa-juros').value);
    const periodoAnos = parseInt(document.getElementById('periodo-anos').value);

    // Converte a taxa de juros anual para mensal
    const taxaJurosMensal = (taxaJurosAnual / 100) / 12;
    const periodoMeses = periodoAnos * 12;

    let saldo = capitalInicial;
    let totalInvestido = capitalInicial;

    const evolucaoSaldo = [capitalInicial];
    const evolucaoInvestido = [capitalInicial];
    const meses = ["Início"]; // Adiciona "Início" para o ponto de partida

    // Lógica do cálculo em JavaScript
    for (let i = 1; i <= periodoMeses; i++) {
        saldo = saldo * (1 + taxaJurosMensal) + aporteMensal;
        totalInvestido += aporteMensal;
        
        evolucaoSaldo.push(saldo);
        evolucaoInvestido.push(totalInvestido);
        meses.push(`Mês ${i}`);
    }

    const rendimento = saldo - totalInvestido;

    // Exibe os valores finais
    document.getElementById('valor-final').textContent = `R$ ${saldo.toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`;
    document.getElementById('valor-investido').textContent = `R$ ${totalInvestido.toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`;
    document.getElementById('valor-rendimento').textContent = `R$ ${rendimento.toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`;

    // Cria ou atualiza o gráfico
    const ctx = document.getElementById('evolucao-chart').getContext('2d');
    
    // Destroi o gráfico anterior se ele existir
    if (window.myChart) {
        window.myChart.destroy();
    }

    window.myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: meses,
            datasets: [{
                label: 'Saldo Total (Investido + Juros)',
                data: evolucaoSaldo,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
                fill: false, // Alterado para 'false' para não preencher a área
                backgroundColor: 'rgba(75, 192, 192, 0.2)'
            }, {
                label: 'Valor Total Investido',
                data: evolucaoInvestido,
                borderColor: 'rgb(255, 99, 132)',
                tension: 0.1,
                fill: false, // Alterado para 'false' para não preencher a área
                backgroundColor: 'rgba(255, 99, 132, 0.2)'
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Mês'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Saldo (R$)'
                    },
                    beginAtZero: true
                }
            }
        }
    });
});