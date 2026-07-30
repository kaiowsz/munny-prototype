// State Management
const appState = {
    mode: 'PF', // 'PF' or 'PJ'
    billingCycle: 'mensal', // 'mensal' or 'anual'
    user: {
        name: 'Usuário Munny',
        email: 'usuario@saldoup.com',
        avatar: 'MU',
        streakDays: 7,
        currentPlan: 'Premium'
    },
    gamification: {
        level: 5,
        title: 'Mestre Financeiro',
        xp: 550,
        xpMax: 600,
        points: 150
    },
    finances: {
        PF: {
            balance: 1875.00,
            incomes: 2300.00,
            expenses: 425.00,
            transactions: [
                { id: 1, title: 'Salário / Provento', amount: 2300.00, type: 'in', category: 'Trabalho', date: 'Hoje' },
                { id: 2, title: 'Supermercado', amount: 275.00, type: 'out', category: 'Alimentação', date: 'Ontem' },
                { id: 3, title: 'Streaming', amount: 150.00, type: 'out', category: 'Lazer', date: '2 dias atrás' }
            ],
            aiInsight: 'Você economizou 18% a mais que no mês anterior! Que tal destinar R$ 200 para sua Meta de Viagem?'
        },
        PJ: {
            balance: 14500.00,
            incomes: 21800.00,
            expenses: 7300.00,
            transactions: [
                { id: 1, title: 'Venda de Serviços', amount: 4500.00, type: 'in', category: 'Faturamento', date: 'Hoje' },
                { id: 2, title: 'Fornecedor de Insumos', amount: 1800.00, type: 'out', category: 'Estoque', date: 'Ontem' },
                { id: 3, title: 'Imposto DAS / MEI', amount: 75.00, type: 'out', category: 'Impostos', date: '3 dias atrás' }
            ],
            aiInsight: 'Os lucros da sua empresa subiram 15% este mês. Excelente! O fluxo de caixa preditivo indica saldo positivo para os próximos 30 dias.'
        }
    },
    goals: [
        { id: 1, title: 'Viagem de Fim de Ano', current: 1200, target: 2000, xpReward: 300, icon: 'plane' },
        { id: 2, title: 'Reserva de Emergência', current: 800, target: 1000, xpReward: 200, icon: 'shield-check' }
    ],
    rewards: [
        { id: 1, tag: 'ALIMENTAÇÃO', tagClass: 'tag-food', title: 'Cupom R$ 15 iFood', cost: 100, claimed: false, code: 'MUNNY-IFOOD15' },
        { id: 2, tag: 'TRANSPORTE', tagClass: 'tag-transp', title: 'Voucher 20% Uber', cost: 200, claimed: false, code: 'MUNNY-UBER20' },
        { id: 3, tag: 'VAREJO', tagClass: 'tag-retail', title: 'Desconto R$ 30 Amazon', cost: 300, claimed: false, code: 'MUNNY-AMZ30' }
    ],
    plans: [
        {
            id: 'basico',
            icon: 'sprout',
            name: 'Plano Básico',
            subtitle: 'Para quem busca simplicidade e controle inicial',
            badge: 'Gratuito',
            badgeClass: 'badge-basic',
            priceMensal: 'R$ 0',
            priceAnual: 'R$ 0',
            period: 'Grátis para sempre',
            billingDetailMensal: 'Sem mensalidade',
            billingDetailAnual: 'Sem mensalidade',
            featuresHeader: 'O que está incluído:',
            features: [
                { text: 'Registro rápido de entradas e saídas', included: true },
                { text: 'Organização e gráficos de categorias', included: true },
                { text: 'Painel visual de saldo consolidado', included: true },
                { text: 'Sistema de Gamificação e XP', included: false },
                { text: 'Marketplace de Recompensas', included: false },
                { text: 'Inteligência Artificial (Munny AI)', included: false }
            ],
            buttonText: 'Plano Atual',
            buttonClass: 'btn-plan-outline'
        },
        {
            id: 'premium',
            icon: 'zap',
            name: 'Plano Premium',
            subtitle: 'Assinatura PF com Gamificação e Cupons',
            badge: 'Mais Popular 🔥',
            badgeClass: 'badge-popular',
            priceMensal: 'R$ 19,90',
            priceAnual: 'R$ 14,90',
            period: '/ mês',
            billingDetailMensal: 'Cobrado R$ 19,90 mensalmente',
            billingDetailAnual: 'Economize 25% (R$ 178,80 cobrados anualmente)',
            featuresHeader: 'Tudo do Básico, mais:',
            features: [
                { text: 'Sistema de Gamificação completo (XP & Níveis)', included: true },
                { text: 'Ranking interno e conquistas exclusivas', included: true },
                { text: 'Marketplace de Recompensas (iFood, Uber, Amazon)', included: true },
                { text: 'Vouchers e descontos em parceiros', included: true },
                { text: 'Ofensiva diária e metas personalizadas', included: true },
                { text: 'Inteligência Artificial (Munny AI)', included: false }
            ],
            buttonText: 'Assinar Premium PF',
            buttonClass: 'btn-plan-primary'
        },
        {
            id: 'corporativo',
            icon: 'building-2',
            name: 'Plano Corporativo',
            subtitle: 'Assinatura MEI / PJ com IA e Open Finance',
            badge: 'Completo (IA)',
            badgeClass: 'badge-corp',
            priceMensal: 'R$ 49,90',
            priceAnual: 'R$ 39,90',
            period: '/ mês',
            billingDetailMensal: 'Cobrado R$ 49,90 mensalmente',
            billingDetailAnual: 'Economize 20% (R$ 478,80 cobrados anualmente)',
            featuresHeader: 'Tudo do Premium, mais:',
            features: [
                { text: 'Inteligência Artificial Munny AI Assistant', included: true },
                { text: 'Categorização automática via Open Finance', included: true },
                { text: 'Fluxo de caixa preditivo para 30 e 60 dias', included: true },
                { text: 'Relatórios gerenciais e DRE simplificada', included: true },
                { text: 'Emissão e conciliação de comprovantes', included: true },
                { text: 'Suporte prioritário a empreendedores', included: true }
            ],
            buttonText: 'Assinar Corporativo PJ',
            buttonClass: 'btn-plan-corp'
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 1000);
    renderApp();
});

function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeElem = document.getElementById('status-time');
    if (timeElem) timeElem.textContent = `${hours}:${minutes}`;
}

function renderApp() {
    renderGamificationCard();
    renderBalanceCard();
    renderTransactionsList();
    renderAIInsight();
    renderGoals();
    renderRewards();
    renderProfile();
    initIcons();
}

function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}

function switchTab(tabName, el) {
    document.querySelectorAll('.tab-page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    
    const targetPage = document.getElementById(`page-${tabName}`);
    if (targetPage) targetPage.classList.add('active');
    if (el) el.classList.add('active');
    initIcons();
}

function toggleMode(mode) {
    appState.mode = mode;
    
    const btnPF = document.getElementById('btn-mode-pf');
    const btnPJ = document.getElementById('btn-mode-pj');
    if (btnPF) btnPF.classList.toggle('active', mode === 'PF');
    if (btnPJ) btnPJ.classList.toggle('active', mode === 'PJ');

    const badge = document.getElementById('mode-badge');
    if (badge) {
        badge.textContent = mode === 'PF' ? 'Pessoa Física' : 'Pequeno Empreendedor';
    }

    renderApp();
    showToast(`Modo alterado para ${mode === 'PF' ? 'Pessoa Física (PF)' : 'Pequeno Empreendedor (PJ)'}!`);
}

function formatCurrency(val) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
}

function formatCurrencyInput(input) {
    let value = input.value.replace(/\D/g, '');
    if (!value) {
        input.value = '';
        return;
    }
    const numericValue = (parseInt(value, 10) / 100).toFixed(2);
    const parts = numericValue.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    input.value = `R$ ${parts.join(',')}`;
}

function parseCurrencyValue(str) {
    if (!str) return 0;
    const clean = str.replace(/[^\d,-]/g, '').replace(',', '.');
    return parseFloat(clean) || 0;
}

function renderGamificationCard() {
    const g = appState.gamification;
    const levelText = document.getElementById('level-display');
    const xpText = document.getElementById('xp-display');
    const xpFill = document.getElementById('xp-fill');
    const pointsText = document.getElementById('points-display');
    const streakText = document.getElementById('streak-display');

    if (levelText) levelText.textContent = `Nível ${g.level} (${g.title})`;
    if (xpText) xpText.textContent = `${g.xp} / ${g.xpMax} XP`;
    if (xpFill) xpFill.style.width = `${Math.min(100, (g.xp / g.xpMax) * 100)}%`;
    if (pointsText) pointsText.textContent = `${g.points} Pts`;
    if (streakText) streakText.textContent = `${appState.user.streakDays} dias de Ofensiva!`;
}

function renderBalanceCard() {
    const currentFin = appState.finances[appState.mode];
    const balanceElem = document.getElementById('balance-val');
    const incomesElem = document.getElementById('incomes-val');
    const expensesElem = document.getElementById('expenses-val');

    if (balanceElem) balanceElem.textContent = formatCurrency(currentFin.balance);
    if (incomesElem) incomesElem.textContent = formatCurrency(currentFin.incomes);
    if (expensesElem) expensesElem.textContent = formatCurrency(currentFin.expenses);

    // Dynamic cashflow bar percentage
    const total = currentFin.incomes + currentFin.expenses;
    const incomeBar = document.getElementById('cashflow-income-bar');
    const expenseBar = document.getElementById('cashflow-expense-bar');
    if (total > 0 && incomeBar && expenseBar) {
        const incomePct = Math.round((currentFin.incomes / total) * 100);
        const expensePct = 100 - incomePct;
        incomeBar.style.width = `${incomePct}%`;
        expenseBar.style.width = `${expensePct}%`;
    }
}

function renderTransactionsList() {
    const container = document.getElementById('recent-transactions');
    if (!container) return;

    const list = appState.finances[appState.mode].transactions;
    if (list.length === 0) {
        container.innerHTML = '<p class="empty-msg">Nenhum registro ainda.</p>';
        return;
    }

    container.innerHTML = list.slice(0, 3).map(tx => `
        <div class="transaction-item">
            <div class="tx-icon ${tx.type}">
                <i data-lucide="${tx.type === 'in' ? 'arrow-down-left' : 'arrow-up-right'}"></i>
            </div>
            <div class="tx-details">
                <span class="tx-title">${escapeHtml(tx.title)}</span>
                <span class="tx-meta">${tx.category} • ${tx.date}</span>
            </div>
            <span class="tx-amount ${tx.type}">
                ${tx.type === 'in' ? '+' : '-'}${formatCurrency(tx.amount)}
            </span>
        </div>
    `).join('');
    initIcons();
}

function renderAIInsight() {
    const elem = document.getElementById('ai-insight-text');
    const modeLabel = document.getElementById('ai-insight-mode');

    if (elem) elem.textContent = appState.finances[appState.mode].aiInsight;
    if (modeLabel) modeLabel.textContent = appState.mode === 'PJ' ? 'PRO CORPORATIVO' : 'INSIGHTS DE IA';
}

function addTransaction(event) {
    event.preventDefault();
    const nameInput = document.getElementById('tx-name');
    const amountInput = document.getElementById('tx-amount');
    const typeSelect = document.getElementById('tx-type');

    const name = nameInput.value.trim() || 'Lançamento Rápido';
    const amount = parseCurrencyValue(amountInput.value);
    const type = typeSelect.value; // 'in' or 'out'

    if (amount <= 0) {
        showToast('Por favor, insira um valor válido!');
        return;
    }

    const currentFin = appState.finances[appState.mode];
    if (type === 'in') {
        currentFin.incomes += amount;
        currentFin.balance += amount;
    } else {
        currentFin.expenses += amount;
        currentFin.balance -= amount;
    }

    currentFin.transactions.unshift({
        id: Date.now(),
        title: name,
        amount: amount,
        type: type,
        category: type === 'in' ? 'Receita' : 'Despesa',
        date: 'Agora'
    });

    nameInput.value = '';
    amountInput.value = '';

    addXP(50);
    renderApp();
    triggerXPAnimation('+50 XP!');
}

function addXP(amount) {
    const g = appState.gamification;
    g.xp += amount;
    g.points += Math.floor(amount / 2); // 1 XP gives 0.5 Pts

    if (g.xp >= g.xpMax) {
        g.xp -= g.xpMax;
        g.level += 1;
        g.xpMax = Math.floor(g.xpMax * 1.25);
        showLevelUpModal(g.level);
    }
}

function triggerXPAnimation(text) {
    const xpBadge = document.getElementById('xp-display');
    if (!xpBadge) return;

    const popup = document.createElement('div');
    popup.className = 'xp-floating-popup';
    popup.textContent = text;
    
    document.body.appendChild(popup);
    const rect = xpBadge.getBoundingClientRect();
    popup.style.left = `${rect.left + rect.width / 2 - 30}px`;
    popup.style.top = `${rect.top - 10}px`;

    setTimeout(() => popup.remove(), 1600);
}

function showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'app-toast';
        toast.className = 'app-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function renderGoals() {
    const container = document.getElementById('goals-list');
    if (!container) return;

    container.innerHTML = appState.goals.map(goal => {
        const percent = Math.min(100, Math.round((goal.current / goal.target) * 100));
        return `
            <div class="goal-item">
                <div class="goal-header">
                    <span style="display: flex; align-items: center; gap: 8px;">
                        <i data-lucide="${goal.icon}" style="width: 18px; height: 18px; color: var(--accent-green);"></i>
                        ${escapeHtml(goal.title)}
                    </span>
                    <span class="goal-amount">${formatCurrency(goal.current)} / ${formatCurrency(goal.target)}</span>
                </div>
                <div class="goal-progress-bg">
                    <div class="goal-progress-fill" style="width: ${percent}%;"></div>
                </div>
                <div class="goal-footer">
                    <span>Progresso: <strong>${percent}%</strong></span>
                    <button class="btn-deposit-goal" onclick="depositToGoal(${goal.id})">+ Guardar Dinheiro</button>
                    <span class="goal-reward">+${goal.xpReward} XP</span>
                </div>
            </div>
        `;
    }).join('');
    initIcons();
}

function depositToGoal(goalId) {
    const goal = appState.goals.find(g => g.id === goalId);
    if (!goal) return;

    const goalIdInput = document.getElementById('deposit-goal-id');
    const goalTitleElem = document.getElementById('deposit-modal-goal-title');
    const amountInput = document.getElementById('deposit-amount');

    if (goalIdInput) goalIdInput.value = goal.id;
    if (goalTitleElem) goalTitleElem.textContent = goal.title;
    if (amountInput) amountInput.value = '';

    const modal = document.getElementById('deposit-modal');
    if (modal) modal.classList.add('active');
    initIcons();
}

function confirmDeposit(event) {
    event.preventDefault();
    const goalId = parseInt(document.getElementById('deposit-goal-id').value);
    const amount = parseCurrencyValue(document.getElementById('deposit-amount').value);

    const goal = appState.goals.find(g => g.id === goalId);
    if (!goal || amount <= 0) {
        showToast('Por favor, insira um valor válido!');
        return;
    }

    const currentBalance = appState.finances[appState.mode].balance;
    if (amount > currentBalance) {
        showToast('Saldo insuficiente em conta para esta transferência!');
        return;
    }

    goal.current = Math.min(goal.target, goal.current + amount);
    
    // Deduct from current balance
    appState.finances[appState.mode].balance -= amount;
    appState.finances[appState.mode].expenses += amount;
    
    closeModal('deposit-modal');
    addXP(30);
    renderApp();
    triggerXPAnimation('+30 XP!');
    showToast(`R$ ${amount.toFixed(2)} guardados na meta "${goal.title}"!`);
}

function createGoal(event) {
    event.preventDefault();
    const titleInput = document.getElementById('new-goal-title');
    const targetInput = document.getElementById('new-goal-target');

    const title = titleInput.value.trim() || 'Nova Meta';
    const target = parseCurrencyValue(targetInput.value) || 500;

    appState.goals.push({
        id: Date.now(),
        title: title,
        current: 0,
        target: target,
        xpReward: 150,
        icon: 'target'
    });

    titleInput.value = '';
    targetInput.value = '';

    addXP(50);
    renderApp();
    triggerXPAnimation('+50 XP!');
    showToast('Nova meta criada com sucesso!');
}

function renderRewards() {
    const container = document.getElementById('rewards-list');
    if (!container) return;

    container.innerHTML = appState.rewards.map(r => `
        <div class="reward-card-item ${r.claimed ? 'claimed' : ''}">
            <div class="reward-info">
                <span class="reward-tag ${r.tagClass}">${r.tag}</span>
                <div class="reward-title">${escapeHtml(r.title)}</div>
                <div class="reward-cost">Custo: <strong>${r.cost} Pts</strong></div>
            </div>
            <button class="btn-claim-mock ${r.claimed ? 'disabled' : ''}" 
                    onclick="claimReward(${r.id})" 
                    ${r.claimed || appState.gamification.points < r.cost ? 'disabled' : ''}>
                ${r.claimed ? 'Resgatado ✓' : 'Resgatar'}
            </button>
        </div>
    `).join('');
}

function claimReward(rewardId) {
    const reward = appState.rewards.find(r => r.id === rewardId);
    if (!reward || reward.claimed) return;

    if (appState.gamification.points < reward.cost) {
        showToast('Pontos insuficientes para este resgate!');
        return;
    }

    appState.gamification.points -= reward.cost;
    reward.claimed = true;
    renderApp();

    showCouponModal(reward);
}

function showCouponModal(reward) {
    const modal = document.getElementById('reward-modal');
    if (!modal) return;

    document.getElementById('reward-modal-title').textContent = reward.title;
    document.getElementById('reward-modal-code').textContent = reward.code;
    modal.classList.add('active');
    initIcons();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
}

function showLevelUpModal(newLevel) {
    const modal = document.getElementById('levelup-modal');
    if (!modal) return;
    document.getElementById('new-level-num').textContent = newLevel;
    modal.classList.add('active');
    initIcons();
}

function renderProfile() {
    const user = appState.user;
    const nameElem = document.getElementById('profile-name');
    const emailElem = document.getElementById('profile-email');
    const planElem = document.getElementById('profile-plan');

    if (nameElem) nameElem.textContent = user.name;
    if (emailElem) emailElem.textContent = user.email;
    if (planElem) planElem.textContent = `Plano ${user.currentPlan} (${appState.mode})`;
}

// CLAUDE-STYLE PLANS MODAL LOGIC
function showPlansModal() {
    renderPlansModal();
    const modal = document.getElementById('plans-modal');
    if (modal) modal.classList.add('active');
    initIcons();
}

function setBillingCycle(cycle) {
    appState.billingCycle = cycle;
    
    const btnMensal = document.getElementById('btn-cycle-mensal');
    const btnAnual = document.getElementById('btn-cycle-anual');
    if (btnMensal) btnMensal.classList.toggle('active', cycle === 'mensal');
    if (btnAnual) btnAnual.classList.toggle('active', cycle === 'anual');

    renderPlansModal();
}

function renderPlansModal() {
    const container = document.getElementById('plans-grid-container');
    if (!container) return;

    const isAnual = appState.billingCycle === 'anual';

    container.innerHTML = appState.plans.map(plan => {
        const price = isAnual ? plan.priceAnual : plan.priceMensal;
        const detail = isAnual ? (plan.billingDetailAnual || plan.billingDetail) : (plan.billingDetailMensal || plan.billingDetail);

        return `
            <div class="plan-card ${plan.id === 'premium' ? 'featured' : ''}">
                <div>
                    <div class="plan-card-icon"><i data-lucide="${plan.icon}"></i></div>
                    <div class="plan-card-header">
                        <h3 class="plan-title">${plan.name}</h3>
                        <span class="plan-badge ${plan.badgeClass}">${plan.badge}</span>
                    </div>
                    <p class="plan-subtitle">${plan.subtitle}</p>

                    <div class="plan-price-box">
                        <span class="plan-price">${price}</span>
                        <span class="plan-period">${plan.period}</span>
                    </div>
                    <p class="plan-billing-detail">${detail}</p>
                </div>

                <button class="${plan.buttonClass}" onclick="selectPlan('${plan.name}')">
                    ${plan.buttonText}
                </button>

                <div class="plan-features-wrapper">
                    <span class="features-header-title">${plan.featuresHeader}</span>
                    <ul class="plan-features">
                        ${plan.features.map(f => `
                            <li class="${f.included ? 'included' : 'excluded'}">
                                <span>${f.included ? '✓' : '✕'}</span>
                                <span>${escapeHtml(f.text)}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    }).join('');
    initIcons();
}

function selectPlan(planName) {
    appState.user.currentPlan = planName;
    renderProfile();
    closeModal('plans-modal');
    showToast(`Plano alterado para ${planName} com sucesso!`);
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, match => {
        const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
        return escapeMap[match];
    });
}
