document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('manutencao-form');
    const tabelaBody = document.getElementById('lista-manutencoes');
    const mensagemVazio = document.getElementById('mensagem-vazio');

    // Funções de I/O (Input/Output)
    const carregarHistorico = () => {
        const json = localStorage.getItem('manutencaoHistorico');
        return json ? JSON.parse(json) : [];
    };

    const salvarHistorico = (hist) => {
        localStorage.setItem('manutencaoHistorico', JSON.stringify(hist));
    };

    // Função principal de renderização da tabela
    const renderizarTabela = () => {
        const historico = carregarHistorico();
        tabelaBody.innerHTML = ''; 

        if (historico.length === 0) { 
            mensagemVazio.style.display = 'block'; 
            return; 
        }
        mensagemVazio.style.display = 'none';

        // Ordenar do mais recente para o mais antigo
        historico.sort((a, b) => new Date(b.data) - new Date(a.data));

        historico.forEach(registro => {
            const row = tabelaBody.insertRow();
            const dataF = new Date(registro.data).toLocaleDateString('pt-BR', {timeZone: 'UTC'});
            const custoF = parseFloat(registro.custo).toFixed(2);
            
            row.insertCell().textContent = registro.placa.toUpperCase();
            row.insertCell().textContent = dataF;
            row.insertCell().textContent = registro.servico;
            row.insertCell().textContent = `R$ ${custoF}`;
            row.insertCell().textContent = registro.obs || 'N/A';
        });
    };
    
    // Evento de submissão do formulário
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        if (!form.checkValidity()) { return; }

        const dados = {
            placa: document.getElementById('placa').value,
            data: document.getElementById('data').value,
            servico: document.getElementById('servico').value,
            custo: document.getElementById('custo').value,
            obs: document.getElementById('obs').value
        };

        // Salvar novo registro
        const historico = carregarHistorico();
        historico.push(dados);
        salvarHistorico(historico);
        
        // Atualizar a visualização
        renderizarTabela();
        
        alert('✅ Manutenção do Veículo ' + dados.placa.toUpperCase() + ' registrada!');

        form.reset();
    });

    // Inicializa a tabela ao carregar a página
    renderizarTabela();
});