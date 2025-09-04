document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('expense-form');
    const descricaoInput = document.getElementById('descricao');
    const valorInput = document.getElementById('valor');
    const tipoInput = document.getElementById('tipo');
    
    const despesaTableBody = document.querySelector('#despesa-table tbody');
    const receitaTableBody = document.querySelector('#receita-table tbody');

    const totalReceitasSpan = document.getElementById('total-receitas');
    const totalDespesasSpan = document.getElementById('total-despesas');
    const saldoSpan = document.getElementById('saldo');

    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    // Função para renderizar as transações nas tabelas corretas
    function renderTransactions() {
        despesaTableBody.innerHTML = '';
        receitaTableBody.innerHTML = '';
        
        let totalReceitas = 0;
        let totalDespesas = 0;

        transactions.forEach((transaction, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.descricao}</td>
                <td>R$ ${transaction.valor.toFixed(2).replace('.', ',')}</td>
                <td><button class="delete-btn" data-index="${index}">Excluir</button></td>
            `;

            if (transaction.tipo === 'receita') {
                receitaTableBody.appendChild(row);
                totalReceitas += transaction.valor;
            } else {
                despesaTableBody.appendChild(row);
                totalDespesas += transaction.valor;
            }
        });

        const saldo = totalReceitas - totalDespesas;
        totalReceitasSpan.textContent = `R$ ${totalReceitas.toFixed(2).replace('.', ',')}`;
        totalDespesasSpan.textContent = `R$ ${totalDespesas.toFixed(2).replace('.', ',')}`;
        saldoSpan.textContent = `R$ ${saldo.toFixed(2).replace('.', ',')}`;

        // Atualiza a classe para a cor do saldo
        if (saldo >= 0) {
            saldoSpan.classList.remove('saldo-negativo');
            saldoSpan.classList.add('saldo-positivo');
        } else {
            saldoSpan.classList.remove('saldo-positivo');
            saldoSpan.classList.add('saldo-negativo');
        }

        // Salva no localStorage
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    // Adicionar nova transação
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTransaction = {
            descricao: descricaoInput.value,
            valor: parseFloat(valorInput.value),
            tipo: tipoInput.value,
        };
        transactions.push(newTransaction);
        renderTransactions();
        form.reset();
    });

    // Excluir transação - o evento agora escuta os dois corpos de tabela
    document.querySelector('.table-group').addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const index = e.target.dataset.index;
            transactions.splice(index, 1);
            renderTransactions();
        }
    });

    // Renderiza a tabela ao carregar a página
    renderTransactions();
});