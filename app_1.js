// Data for the dashboard
const projectData = [
{"ID":1,"Fase":"FASE 1","Atividade":"Definir Avatar e Público-Alvo Ideal","Data_Inicio":"28/08/2025","Data_Fim":"29/08/2025","Duracao_Dias":2,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Workshop conjunto para definir persona detalhada"},
{"ID":2,"Fase":"FASE 1","Atividade":"Pesquisar Dores e Necessidades do Público","Data_Inicio":"30/08/2025","Data_Fim":"01/09/2025","Duracao_Dias":3,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Pesquisa profunda em grupos, fóruns e análise concorrentes"},
{"ID":3,"Fase":"FASE 1","Atividade":"Criar Mapa Mental do Conteúdo do Curso","Data_Inicio":"02/09/2025","Data_Fim":"02/09/2025","Duracao_Dias":1,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Sistematizar todo conhecimento visualmente"},
{"ID":4,"Fase":"FASE 1","Atividade":"Definir Estrutura Completa do Curso","Data_Inicio":"03/09/2025","Data_Fim":"04/09/2025","Duracao_Dias":2,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Módulos, aulas, sequência pedagógica detalhada"},
{"ID":5,"Fase":"FASE 1","Atividade":"Criar Nome Final e Posicionamento","Data_Inicio":"05/09/2025","Data_Fim":"05/09/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Brainstorming conjunto - decisão estratégica"},
{"ID":6,"Fase":"FASE 1","Atividade":"Desenvolver Identidade Visual Completa","Data_Inicio":"06/09/2025","Data_Fim":"08/09/2025","Duracao_Dias":3,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Logo, paleta, tipografia, templates base"},
{"ID":7,"Fase":"FASE 1","Atividade":"Criar Roteiro de Conteúdo para Instagram","Data_Inicio":"09/09/2025","Data_Fim":"10/09/2025","Duracao_Dias":2,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"30 posts planejados com copy completa"},
{"ID":8,"Fase":"FASE 1","Atividade":"Preparar Templates de Posts e Stories","Data_Inicio":"09/09/2025","Data_Fim":"11/09/2025","Duracao_Dias":3,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"15 templates posts + 20 templates stories"},
{"ID":9,"Fase":"FASE 1","Atividade":"Definir Cronograma Editorial Completo","Data_Inicio":"12/09/2025","Data_Fim":"12/09/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Calendário editorial até dezembro"},
{"ID":10,"Fase":"FASE 1","Atividade":"Configurar Perfis e Bio Otimizada","Data_Inicio":"13/09/2025","Data_Fim":"13/09/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Instagram, YouTube, TikTok otimizados"},
{"ID":11,"Fase":"FASE 1","Atividade":"Teste e Validação da Estratégia","Data_Inicio":"14/09/2025","Data_Fim":"14/09/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Revisão geral fase 1 - ajustes finais"},
{"ID":12,"Fase":"FASE 1","Atividade":"Ajustes Finais Estrutura","Data_Inicio":"15/09/2025","Data_Fim":"15/09/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"MÉDIA","Observacoes":"Última revisão antes produção conteúdo"},
{"ID":13,"Fase":"FASE 2","Atividade":"Lançar Perfil Instagram - Primeiros Posts","Data_Inicio":"16/09/2025","Data_Fim":"16/09/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Lançamento oficial com posts e stories"},
{"ID":14,"Fase":"FASE 2","Atividade":"Post 1: Apresentação do Projeto","Data_Inicio":"17/09/2025","Data_Fim":"17/09/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Vídeo conjunto - primeiro impacto"},
{"ID":15,"Fase":"FASE 2","Atividade":"Post 2: Dor do Público-Alvo","Data_Inicio":"18/09/2025","Data_Fim":"19/09/2025","Duracao_Dias":2,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Carrossel educativo + copy engajante"},
{"ID":16,"Fase":"FASE 2","Atividade":"Post 3: Dica Prática de Artesanato","Data_Inicio":"20/09/2025","Data_Fim":"21/09/2025","Duracao_Dias":2,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Tutorial em vídeo ou carrossel detalhado"},
{"ID":17,"Fase":"FASE 2","Atividade":"Expansão para YouTube - Criação Canal","Data_Inicio":"22/09/2025","Data_Fim":"23/09/2025","Duracao_Dias":2,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Canal completo: arte, descrição, trailer"},
{"ID":18,"Fase":"FASE 2","Atividade":"Post 4: História Pessoal/Conexão","Data_Inicio":"24/09/2025","Data_Fim":"24/09/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Storytelling para conexão emocional"},
{"ID":19,"Fase":"FASE 2","Atividade":"Vídeo YouTube 1: Tutorial Básico","Data_Inicio":"25/09/2025","Data_Fim":"27/09/2025","Duracao_Dias":3,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Gravação + edição básica do primeiro vídeo"},
{"ID":20,"Fase":"FASE 2","Atividade":"Post 5: Erro Comum + Solução","Data_Inicio":"28/09/2025","Data_Fim":"28/09/2025","Duracao_Dias":1,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Educativo sobre erros de iniciantes"},
{"ID":21,"Fase":"FASE 2","Atividade":"Post Instagram: Bastidores Gravação","Data_Inicio":"29/09/2025","Data_Fim":"29/09/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"MÉDIA","Observacoes":"Stories e posts dos bastidores"},
{"ID":22,"Fase":"FASE 2","Atividade":"Vídeo YouTube 2: Materiais Essenciais","Data_Inicio":"30/09/2025","Data_Fim":"02/10/2025","Duracao_Dias":3,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Lista completa + demonstração materiais"},
{"ID":23,"Fase":"FASE 2","Atividade":"Expansão para TikTok","Data_Inicio":"01/10/2025","Data_Fim":"01/10/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"MÉDIA","Observacoes":"Setup do perfil business"},
{"ID":24,"Fase":"FASE 2","Atividade":"Post Instagram: Depoimento/Case","Data_Inicio":"02/10/2025","Data_Fim":"02/10/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Case próprio ou de conhecida"},
{"ID":25,"Fase":"FASE 2","Atividade":"TikTok 1: Antes e Depois","Data_Inicio":"03/10/2025","Data_Fim":"03/10/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"MÉDIA","Observacoes":"Primeiro vídeo transformação"},
{"ID":26,"Fase":"FASE 2","Atividade":"Cross-posting Estratégico","Data_Inicio":"04/10/2025","Data_Fim":"04/10/2025","Duracao_Dias":1,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"MÉDIA","Observacoes":"Adaptar conteúdo para múltiplas plataformas"},
{"ID":27,"Fase":"FASE 2","Atividade":"Análise Métricas e Ajustes","Data_Inicio":"05/10/2025","Data_Fim":"05/10/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Review mensal + estratégia outubro"},
{"ID":28,"Fase":"FASE 3","Atividade":"Script Módulo 1 - Fundamentos","Data_Inicio":"06/10/2025","Data_Fim":"08/10/2025","Duracao_Dias":3,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Roteiro detalhado 3 primeiras aulas"},
{"ID":29,"Fase":"FASE 3","Atividade":"Preparar Cenário e Equipamentos","Data_Inicio":"09/10/2025","Data_Fim":"09/10/2025","Duracao_Dias":1,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Setup otimizado de gravação"},
{"ID":30,"Fase":"FASE 3","Atividade":"Gravar Módulo 1 - Aulas 1-3","Data_Inicio":"10/10/2025","Data_Fim":"11/10/2025","Duracao_Dias":2,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"ALTA","Observacoes":"Gravação intensiva - 3 aulas completas"},
{"ID":78,"Fase":"FASE 6","Atividade":"DIA D - WORKSHOP GRATUITO AO VIVO","Data_Inicio":"28/11/2025","Data_Fim":"28/11/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"CRÍTICA","Observacoes":"Workshop + pitch - momento crucial"},
{"ID":79,"Fase":"FASE 6","Atividade":"ABERTURA CARRINHO DE VENDAS","Data_Inicio":"28/11/2025","Data_Fim":"28/11/2025","Duracao_Dias":1,"Responsavel":"Cátia","Status":"A fazer","Prioridade":"CRÍTICA","Observacoes":"Ativação durante o pitch"},
{"ID":89,"Fase":"FASE 6","Atividade":"FECHAMENTO CARRINHO DE VENDAS","Data_Inicio":"05/12/2025","Data_Fim":"05/12/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"CRÍTICA","Observacoes":"23h59 - fim das vendas"},
{"ID":92,"Fase":"FASE 7","Atividade":"AULA INAUGURAL AO VIVO DA TURMA","Data_Inicio":"08/12/2025","Data_Fim":"08/12/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"CRÍTICA","Observacoes":"Primeira aula oficial - boas-vindas"},
{"ID":93,"Fase":"FASE 7","Atividade":"INÍCIO ENTREGA BÔNUS - Desafio Primeira Venda","Data_Inicio":"08/12/2025","Data_Fim":"08/12/2025","Duracao_Dias":1,"Responsavel":"Dandara","Status":"A fazer","Prioridade":"CRÍTICA","Observacoes":"Lançar desafio Primeira Venda até o Natal"},
{"ID":113,"Fase":"FASE 8","Atividade":"ENCERRAMENTO OFICIAL DESAFIO BÔNUS","Data_Inicio":"31/12/2025","Data_Fim":"31/12/2025","Duracao_Dias":1,"Responsavel":"Cátia e Dandara","Status":"A fazer","Prioridade":"CRÍTICA","Observacoes":"Grand finale desafio Natal"}
];

// Global variables
let filteredData = [...projectData];
let currentSort = { column: null, direction: 'asc' };
let editingActivity = null;
let charts = {};

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
});

// Initialize dashboard
function initializeDashboard() {
    populateFilters();
    updateStatistics();
    renderTable();
    renderTimeline();
    initializeCharts();
}

// Setup event listeners
function setupEventListeners() {
    // Filter event listeners
    const filterFase = document.getElementById('filter-fase');
    const filterResponsavel = document.getElementById('filter-responsavel');
    const filterStatus = document.getElementById('filter-status');
    const filterPrioridade = document.getElementById('filter-prioridade');
    const searchInput = document.getElementById('search-input');
    const clearFiltersBtn = document.getElementById('clear-filters');

    if (filterFase) filterFase.addEventListener('change', applyFilters);
    if (filterResponsavel) filterResponsavel.addEventListener('change', applyFilters);
    if (filterStatus) filterStatus.addEventListener('change', applyFilters);
    if (filterPrioridade) filterPrioridade.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearFilters);

    // Table sorting
    document.querySelectorAll('.sortable').forEach(th => {
        th.addEventListener('click', () => sortTable(th.dataset.column));
    });

    // Export button
    const exportBtn = document.getElementById('export-csv');
    if (exportBtn) exportBtn.addEventListener('click', exportToCSV);

    // Modal event listeners
    const modalClose = document.getElementById('modal-close');
    const cancelEdit = document.getElementById('cancel-edit');
    const saveChanges = document.getElementById('save-changes');
    const modalBackdrop = document.querySelector('.modal-backdrop');

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (cancelEdit) cancelEdit.addEventListener('click', closeModal);
    if (saveChanges) saveChanges.addEventListener('click', handleSaveChanges);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    // Table row click for editing - Use event delegation
    const tableBody = document.getElementById('activities-tbody');
    if (tableBody) {
        tableBody.addEventListener('click', function(e) {
            const row = e.target.closest('tr');
            if (row && row.dataset.id && !e.target.closest('button')) {
                const activityId = parseInt(row.dataset.id);
                openEditModal(activityId);
            }
        });
    }
}

// Populate filter dropdowns
function populateFilters() {
    const fases = [...new Set(projectData.map(item => item.Fase))].sort();
    const responsaveis = [...new Set(projectData.map(item => item.Responsavel))].sort();

    populateSelect('filter-fase', fases);
    populateSelect('filter-responsavel', responsaveis);
}

function populateSelect(elementId, options) {
    const select = document.getElementById(elementId);
    if (!select) return;
    
    // Clear existing options (except first one)
    const firstOption = select.firstElementChild;
    select.innerHTML = '';
    if (firstOption) {
        select.appendChild(firstOption);
    }
    
    options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option;
        optionElement.textContent = option;
        select.appendChild(optionElement);
    });
}

// Apply filters
function applyFilters() {
    const faseFilter = document.getElementById('filter-fase');
    const responsavelFilter = document.getElementById('filter-responsavel');
    const statusFilter = document.getElementById('filter-status');
    const prioridadeFilter = document.getElementById('filter-prioridade');
    const searchInput = document.getElementById('search-input');

    const fase = faseFilter ? faseFilter.value : '';
    const responsavel = responsavelFilter ? responsavelFilter.value : '';
    const status = statusFilter ? statusFilter.value : '';
    const prioridade = prioridadeFilter ? prioridadeFilter.value : '';
    const search = searchInput ? searchInput.value.toLowerCase() : '';

    filteredData = projectData.filter(item => {
        const matchesFase = !fase || item.Fase === fase;
        const matchesResponsavel = !responsavel || item.Responsavel === responsavel;
        const matchesStatus = !status || item.Status === status;
        const matchesPrioridade = !prioridade || item.Prioridade === prioridade;
        const matchesSearch = !search || 
            item.Atividade.toLowerCase().includes(search) ||
            item.Observacoes.toLowerCase().includes(search);

        return matchesFase && matchesResponsavel && matchesStatus && matchesPrioridade && matchesSearch;
    });

    updateStatistics();
    renderTable();
    updateCharts();
}

// Clear filters
function clearFilters() {
    const faseFilter = document.getElementById('filter-fase');
    const responsavelFilter = document.getElementById('filter-responsavel');
    const statusFilter = document.getElementById('filter-status');
    const prioridadeFilter = document.getElementById('filter-prioridade');
    const searchInput = document.getElementById('search-input');

    if (faseFilter) faseFilter.value = '';
    if (responsavelFilter) responsavelFilter.value = '';
    if (statusFilter) statusFilter.value = '';
    if (prioridadeFilter) prioridadeFilter.value = '';
    if (searchInput) searchInput.value = '';
    
    filteredData = [...projectData];
    updateStatistics();
    renderTable();
    updateCharts();
}

// Update statistics
function updateStatistics() {
    const total = filteredData.length;
    const completed = filteredData.filter(item => item.Status === 'Concluído').length;
    const inProgress = filteredData.filter(item => item.Status === 'Em andamento').length;
    const overdue = filteredData.filter(item => isOverdue(item)).length;
    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Update header metrics
    const progressGeneral = document.getElementById('progress-general');
    const totalActivities = document.getElementById('total-activities');
    if (progressGeneral) progressGeneral.textContent = `${progressPercentage}%`;
    if (totalActivities) totalActivities.textContent = total;

    // Update stat cards
    const statTotal = document.getElementById('stat-total');
    const statCompleted = document.getElementById('stat-completed');
    const statProgress = document.getElementById('stat-progress');
    const statOverdue = document.getElementById('stat-overdue');

    if (statTotal) statTotal.textContent = total;
    if (statCompleted) statCompleted.textContent = completed;
    if (statProgress) statProgress.textContent = inProgress;
    if (statOverdue) statOverdue.textContent = overdue;
}

// Check if activity is overdue
function isOverdue(activity) {
    if (activity.Status === 'Concluído') return false;
    const today = new Date();
    const endDate = parseDate(activity.Data_Fim);
    return endDate < today;
}

// Parse date in DD/MM/YYYY format
function parseDate(dateString) {
    const [day, month, year] = dateString.split('/');
    return new Date(year, month - 1, day);
}

// Format date for display
function formatDate(dateString) {
    return dateString; // Keep original format
}

// Sort table
function sortTable(column) {
    if (currentSort.column === column) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.column = column;
        currentSort.direction = 'asc';
    }

    filteredData.sort((a, b) => {
        let valueA = a[column];
        let valueB = b[column];

        // Handle numeric columns
        if (column === 'ID' || column === 'Duracao_Dias') {
            valueA = parseInt(valueA);
            valueB = parseInt(valueB);
        }

        // Handle date columns
        if (column === 'Data_Inicio' || column === 'Data_Fim') {
            valueA = parseDate(valueA);
            valueB = parseDate(valueB);
        }

        let comparison = 0;
        if (valueA > valueB) comparison = 1;
        if (valueA < valueB) comparison = -1;

        return currentSort.direction === 'asc' ? comparison : -comparison;
    });

    renderTable();
}

// Render table
function renderTable() {
    const tbody = document.getElementById('activities-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    if (filteredData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <div class="empty-state-text">Nenhuma atividade encontrada</div>
                </td>
            </tr>
        `;
        return;
    }

    filteredData.forEach(activity => {
        const row = document.createElement('tr');
        row.dataset.id = activity.ID;
        row.style.cursor = 'pointer';
        
        const statusClass = getStatusClass(activity.Status);
        const priorityClass = getPriorityClass(activity.Prioridade);
        const overdue = isOverdue(activity);
        
        if (overdue && activity.Status !== 'Concluído') {
            row.style.backgroundColor = '#FEE2E2';
        }

        row.innerHTML = `
            <td>${activity.ID}</td>
            <td><strong>${activity.Fase}</strong></td>
            <td>${activity.Atividade}</td>
            <td>${formatDate(activity.Data_Inicio)}</td>
            <td>${formatDate(activity.Data_Fim)}</td>
            <td>${activity.Duracao_Dias} dia${activity.Duracao_Dias !== 1 ? 's' : ''}</td>
            <td>${activity.Responsavel}</td>
            <td><span class="status-badge status-badge--${statusClass}">${activity.Status}</span></td>
            <td><span class="priority-badge priority-badge--${priorityClass}">${activity.Prioridade}</span></td>
        `;

        tbody.appendChild(row);
    });
}

// Get status CSS class
function getStatusClass(status) {
    const statusMap = {
        'A fazer': 'todo',
        'Em andamento': 'progress',
        'Concluído': 'completed',
        'Pausado': 'paused'
    };
    return statusMap[status] || 'todo';
}

// Get priority CSS class
function getPriorityClass(priority) {
    const priorityMap = {
        'CRÍTICA': 'critica',
        'ALTA': 'alta',
        'MÉDIA': 'media',
        'BAIXA': 'baixa'
    };
    return priorityMap[priority] || 'media';
}

// Render timeline
function renderTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;
    
    const phases = [...new Set(projectData.map(item => item.Fase))].sort();
    
    container.innerHTML = '';
    
    phases.forEach(phase => {
        const phaseActivities = projectData.filter(item => item.Fase === phase);
        const startDate = phaseActivities.reduce((earliest, activity) => {
            const date = parseDate(activity.Data_Inicio);
            return date < earliest ? date : earliest;
        }, parseDate(phaseActivities[0].Data_Inicio));
        
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-phase">${phase}</div>
            <div class="timeline-date">${startDate.toLocaleDateString('pt-BR')}</div>
        `;
        container.appendChild(timelineItem);
    });
}

// Initialize charts
function initializeCharts() {
    initProgressChart();
    initResponsibleChart();
    initPriorityChart();
}

// Initialize progress chart
function initProgressChart() {
    const ctx = document.getElementById('progress-chart');
    if (!ctx) return;
    
    const context = ctx.getContext('2d');
    const phases = [...new Set(projectData.map(item => item.Fase))].sort();
    
    const data = phases.map(phase => {
        const phaseActivities = projectData.filter(item => item.Fase === phase);
        const completed = phaseActivities.filter(item => item.Status === 'Concluído').length;
        return Math.round((completed / phaseActivities.length) * 100);
    });

    charts.progress = new Chart(context, {
        type: 'bar',
        data: {
            labels: phases,
            datasets: [{
                label: 'Progresso (%)',
                data: data,
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Initialize responsible chart
function initResponsibleChart() {
    const ctx = document.getElementById('responsible-chart');
    if (!ctx) return;
    
    const context = ctx.getContext('2d');
    const responsibles = [...new Set(projectData.map(item => item.Responsavel))];
    
    const data = responsibles.map(responsible => 
        projectData.filter(item => item.Responsavel === responsible).length
    );

    charts.responsible = new Chart(context, {
        type: 'pie',
        data: {
            labels: responsibles,
            datasets: [{
                data: data,
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Initialize priority chart
function initPriorityChart() {
    const ctx = document.getElementById('priority-chart');
    if (!ctx) return;
    
    const context = ctx.getContext('2d');
    const priorities = ['CRÍTICA', 'ALTA', 'MÉDIA', 'BAIXA'];
    
    const data = priorities.map(priority => 
        projectData.filter(item => item.Prioridade === priority).length
    );

    charts.priority = new Chart(context, {
        type: 'bar',
        data: {
            labels: priorities,
            datasets: [{
                label: 'Quantidade',
                data: data,
                backgroundColor: ['#DB4545', '#FFC185', '#D2BA4C', '#5D878F']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Update charts
function updateCharts() {
    // Update progress chart with filtered data
    if (charts.progress) {
        const phases = [...new Set(filteredData.map(item => item.Fase))].sort();
        const data = phases.map(phase => {
            const phaseActivities = filteredData.filter(item => item.Fase === phase);
            const completed = phaseActivities.filter(item => item.Status === 'Concluído').length;
            return phaseActivities.length > 0 ? Math.round((completed / phaseActivities.length) * 100) : 0;
        });
        
        charts.progress.data.labels = phases;
        charts.progress.data.datasets[0].data = data;
        charts.progress.update();
    }

    // Update responsible chart with filtered data
    if (charts.responsible) {
        const responsibles = [...new Set(filteredData.map(item => item.Responsavel))];
        const data = responsibles.map(responsible => 
            filteredData.filter(item => item.Responsavel === responsible).length
        );
        
        charts.responsible.data.labels = responsibles;
        charts.responsible.data.datasets[0].data = data;
        charts.responsible.update();
    }

    // Update priority chart with filtered data
    if (charts.priority) {
        const priorities = ['CRÍTICA', 'ALTA', 'MÉDIA', 'BAIXA'];
        const data = priorities.map(priority => 
            filteredData.filter(item => item.Prioridade === priority).length
        );
        
        charts.priority.data.datasets[0].data = data;
        charts.priority.update();
    }
}

// Open edit modal
function openEditModal(activityId) {
    editingActivity = projectData.find(item => item.ID === activityId);
    if (!editingActivity) return;

    const editStatus = document.getElementById('edit-status');
    const editDataConclusao = document.getElementById('edit-data-conclusao');
    const editResultado = document.getElementById('edit-resultado');
    const modal = document.getElementById('edit-modal');

    if (editStatus) editStatus.value = editingActivity.Status;
    if (editDataConclusao) editDataConclusao.value = '';
    if (editResultado) editResultado.value = editingActivity.Observacoes || '';
    if (modal) modal.classList.remove('hidden');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('edit-modal');
    if (modal) modal.classList.add('hidden');
    editingActivity = null;
}

// Save changes
function handleSaveChanges() {
    if (!editingActivity) return;

    const editStatus = document.getElementById('edit-status');
    const editDataConclusao = document.getElementById('edit-data-conclusao');
    const editResultado = document.getElementById('edit-resultado');

    const newStatus = editStatus ? editStatus.value : editingActivity.Status;
    const dataConclusao = editDataConclusao ? editDataConclusao.value : '';
    const resultado = editResultado ? editResultado.value : '';

    // Update the activity
    editingActivity.Status = newStatus;
    if (dataConclusao) {
        editingActivity.Data_Conclusao = dataConclusao;
    }
    editingActivity.Observacoes = resultado;

    // Refresh the display
    applyFilters(); // This will update statistics, table, and charts
    closeModal();
}

// Export to CSV
function exportToCSV() {
    const headers = ['ID', 'Fase', 'Atividade', 'Data_Inicio', 'Data_Fim', 'Duracao_Dias', 'Responsavel', 'Status', 'Prioridade', 'Observacoes'];
    
    let csvContent = '\uFEFF' + headers.join(',') + '\n'; // Add BOM for UTF-8
    
    filteredData.forEach(row => {
        const values = headers.map(header => {
            const value = row[header] || '';
            // Escape quotes and wrap in quotes if contains comma
            return value.toString().includes(',') ? `"${value.replace(/"/g, '""')}"` : value;
        });
        csvContent += values.join(',') + '\n';
    });

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'artesa_prospera_atividades.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Show feedback to user
    alert('Arquivo CSV exportado com sucesso!');
}