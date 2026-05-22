const STORAGE_KEY = "roboSinaisWebApp.v1";

const MARKETS = [
  { id: "over15", label: "Over 1.5 Gols" },
  { id: "under35", label: "Under 3.5 Gols" },
  { id: "bttsYes", label: "Ambas Marcam — Sim" },
  { id: "bttsNo", label: "Ambas Marcam — Não" },
  { id: "doubleChance", label: "Chance Dupla" },
  { id: "favoriteWin", label: "Favorito Seco" },
  { id: "over25", label: "Over 2.5 Gols" },
  { id: "under25", label: "Under 2.5 Gols" },
  { id: "draw", label: "Empate" },
  { id: "correctScore", label: "Placar Correto" }
];

const SCORE_OPTIONS = ["0x0", "1x0", "0x1", "1x1", "2x0", "0x2", "2x1", "1x2", "2x2", "3x0", "0x3", "3x1", "1x3"];

const SETS = {
  dryScores: new Set(["0x0", "1x0", "0x1", "2x0", "0x2"]),
  controlledScores: new Set(["0x0", "1x0", "0x1", "1x1", "2x0", "0x2", "2x1", "1x2"]),
  bothScore: new Set(["1x1", "2x1", "1x2", "2x2", "3x1", "1x3"]),
  overScores: new Set(["2x0", "0x2", "2x1", "1x2", "3x0", "0x3", "3x1", "1x3", "2x2"])
};

const union = (...sets) => new Set(sets.flatMap(set => Array.from(set)));

const RULES = [
  {
    code: "R1",
    name: "Over 1.5 Conservador",
    market: "over15",
    profile: "Conservador",
    status: "Ativo",
    minOdd: 1.25,
    maxOdd: 1.55,
    minBacktestPercent: 70,
    maxMaximaSemBater: 3,
    minConfirmations: 2,
    stakePercent: 1.0,
    priority: 1,
    allowedWindows: [[9, 12], [14, 17], [20, 22]],
    allowedScoreTags: union(SETS.overScores, SETS.bothScore),
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 2
  },
  {
    code: "R2",
    name: "Under 3.5 Gols",
    market: "under35",
    profile: "Conservador",
    status: "Ativo",
    minOdd: 1.25,
    maxOdd: 1.65,
    minBacktestPercent: 68,
    maxMaximaSemBater: 4,
    minConfirmations: 2,
    stakePercent: 1.0,
    priority: 2,
    allowedWindows: [[9, 12], [15, 17]],
    allowedScoreTags: SETS.controlledScores,
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 2
  },
  {
    code: "R3",
    name: "Ambas Marcam Sim",
    market: "bttsYes",
    profile: "Moderado",
    status: "Ativo",
    minOdd: 1.60,
    maxOdd: 2.10,
    minBacktestPercent: 58,
    maxMaximaSemBater: 4,
    minConfirmations: 3,
    stakePercent: 0.75,
    priority: 3,
    allowedWindows: [[14, 17], [20, 22]],
    allowedScoreTags: SETS.bothScore,
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 2
  },
  {
    code: "R4",
    name: "Ambas Marcam Não",
    market: "bttsNo",
    profile: "Moderado",
    status: "Restrito",
    minOdd: 1.65,
    maxOdd: 2.20,
    minBacktestPercent: 56,
    maxMaximaSemBater: 4,
    minConfirmations: 3,
    stakePercent: 0.5,
    priority: 8,
    allowedWindows: [[9, 11], [14, 16]],
    allowedScoreTags: SETS.dryScores,
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 1
  },
  {
    code: "R5",
    name: "Chance Dupla Favorito",
    market: "doubleChance",
    profile: "Conservador",
    status: "Ativo",
    minOdd: 1.25,
    maxOdd: 1.55,
    minBacktestPercent: 65,
    maxMaximaSemBater: 4,
    minConfirmations: 2,
    stakePercent: 1.0,
    priority: 2,
    allowedWindows: [[10, 12], [14, 17], [20, 22]],
    allowedScoreTags: union(SETS.controlledScores, SETS.overScores, SETS.bothScore),
    requiresFavoriteEdge: true,
    maxSignalsPerDay: 2
  },
  {
    code: "R6",
    name: "Favorito Seco",
    market: "favoriteWin",
    profile: "Moderado",
    status: "Restrito",
    minOdd: 1.60,
    maxOdd: 2.20,
    minBacktestPercent: 55,
    maxMaximaSemBater: 3,
    minConfirmations: 3,
    stakePercent: 0.5,
    priority: 7,
    allowedWindows: [[14, 16], [20, 22]],
    allowedScoreTags: union(SETS.controlledScores, SETS.overScores),
    requiresFavoriteEdge: true,
    maxSignalsPerDay: 1
  },
  {
    code: "R7",
    name: "Over 2.5 Gols",
    market: "over25",
    profile: "Agressivo",
    status: "Restrito",
    minOdd: 1.70,
    maxOdd: 2.20,
    minBacktestPercent: 55,
    maxMaximaSemBater: 4,
    minConfirmations: 3,
    stakePercent: 0.5,
    priority: 6,
    allowedWindows: [[14, 17], [20, 22]],
    allowedScoreTags: union(SETS.overScores, SETS.bothScore),
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 1
  },
  {
    code: "R8",
    name: "Under 2.5 Gols",
    market: "under25",
    profile: "Moderado",
    status: "Restrito",
    minOdd: 1.65,
    maxOdd: 2.15,
    minBacktestPercent: 56,
    maxMaximaSemBater: 4,
    minConfirmations: 3,
    stakePercent: 0.5,
    priority: 5,
    allowedWindows: [[9, 12], [15, 17]],
    allowedScoreTags: union(SETS.dryScores, new Set(["1x1"])),
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 1
  },
  {
    code: "R9",
    name: "Empate Controlado",
    market: "draw",
    profile: "Agressivo",
    status: "Restrito",
    minOdd: 3.00,
    maxOdd: 4.20,
    minBacktestPercent: 30,
    maxMaximaSemBater: 6,
    minConfirmations: 4,
    stakePercent: 0.25,
    priority: 9,
    allowedWindows: [[14, 16], [20, 22]],
    allowedScoreTags: new Set(["0x0", "1x1", "2x2"]),
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 1
  },
  {
    code: "R10",
    name: "Placar Correto Micro",
    market: "correctScore",
    profile: "Muito agressivo",
    status: "Bloqueado",
    minOdd: 5.00,
    maxOdd: 15.00,
    minBacktestPercent: 12,
    maxMaximaSemBater: 8,
    minConfirmations: 5,
    stakePercent: 0.10,
    priority: 10,
    allowedWindows: [[14, 15]],
    allowedScoreTags: new Set(["1x0", "1x1", "2x0", "2x1"]),
    requiresFavoriteEdge: false,
    maxSignalsPerDay: 1
  }
];

let state = loadState();

function defaultState() {
  return {
    bankroll: {
      balance: 500,
      baseStakePercent: 1,
      stopLossUnits: 3,
      stopGainUnits: 4,
      dailyPnlUnits: 0,
      consecutiveReds: 0,
      entriesToday: 0,
      maxEntriesPerDay: 6,
      dateKey: todayKey()
    },
    selectedScores: [],
    history: []
  };
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!parsed) return defaultState();
    if (parsed.bankroll?.dateKey !== todayKey()) {
      parsed.bankroll.dailyPnlUnits = 0;
      parsed.bankroll.consecutiveReds = 0;
      parsed.bankroll.entriesToday = 0;
      parsed.bankroll.dateKey = todayKey();
    }
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function currency(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value || 0));
}

function formatUnits(value) {
  return `${Number(value || 0).toFixed(1)} u`;
}

function marketLabel(marketId) {
  return MARKETS.find(m => m.id === marketId)?.label || marketId;
}

function init() {
  setCurrentTime();
  renderScoreTags();
  renderMarketInputs();
  renderRules();
  bindNavigation();
  bindAnalysis();
  bindBankroll();
  bindInstallHelp();
  renderAll();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  }
}

function setCurrentTime() {
  const input = document.querySelector("#analysisTime");
  const now = new Date();
  input.value = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function renderScoreTags() {
  const container = document.querySelector("#scoreTags");
  container.innerHTML = SCORE_OPTIONS.map(score => `
    <button type="button" class="tag-btn ${state.selectedScores.includes(score) ? "selected" : ""}" data-score="${score}">${score}</button>
  `).join("");

  container.querySelectorAll("[data-score]").forEach(btn => {
    btn.addEventListener("click", () => {
      const score = btn.dataset.score;
      if (state.selectedScores.includes(score)) {
        state.selectedScores = state.selectedScores.filter(item => item !== score);
      } else {
        state.selectedScores.push(score);
      }
      saveState();
      renderScoreTags();
    });
  });
}

function renderMarketInputs() {
  const container = document.querySelector("#marketInputs");
  container.innerHTML = MARKETS.map((market, index) => `
    <div class="market-block ${index < 3 ? "open" : ""}">
      <button class="market-header" type="button">
        <span>${market.label}</span>
        <span>abrir</span>
      </button>
      <div class="market-body">
        <div class="split">
          <label>
            Odd
            <input data-market="${market.id}" data-field="odd" type="number" min="0" step="0.01" value="0" inputmode="decimal" />
          </label>
          <label>
            Backtest %
            <input data-market="${market.id}" data-field="backtestPercent" type="number" min="0" max="100" step="0.1" value="0" inputmode="decimal" />
          </label>
        </div>
        <label>
          Máxima sem bater
          <input data-market="${market.id}" data-field="maximaSemBater" type="number" min="0" max="30" step="1" value="0" inputmode="numeric" />
        </label>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".market-header").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".market-block").classList.toggle("open");
    });
  });
}

function renderRules() {
  const container = document.querySelector("#robotsList");
  container.innerHTML = RULES.sort((a, b) => a.priority - b.priority).map(rule => `
    <article class="card robot-card">
      <div class="robot-top">
        <div>
          <h3>${rule.code} • ${rule.name}</h3>
          <p class="muted">${marketLabel(rule.market)} • ${rule.profile}</p>
        </div>
        <span class="status-pill ${rule.status === "Ativo" ? "risk-ok" : rule.status === "Restrito" ? "risk-warn" : "risk-block"}">${rule.status}</span>
      </div>
      <div class="robot-details">
        <span>Odd: ${rule.minOdd.toFixed(2)}–${rule.maxOdd.toFixed(2)}</span>
        <span>Backtest mín.: ${rule.minBacktestPercent}%</span>
        <span>Máxima limite: ${rule.maxMaximaSemBater}</span>
        <span>Stake: ${rule.stakePercent}%</span>
        <span>Confirmações: ${rule.minConfirmations}</span>
        <span>Janelas: ${windowsLabel(rule.allowedWindows)}</span>
      </div>
    </article>
  `).join("");
}

function windowsLabel(windows) {
  return windows.map(([start, end]) => `${String(start).padStart(2, "0")}h–${String(end).padStart(2, "0")}h`).join(", ");
}

function bindNavigation() {
  document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", () => goToPage(button.dataset.page));
  });
}

function goToPage(pageId) {
  document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === pageId));
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.page === pageId));
  if (pageId === "bankroll") renderBankrollForm();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function bindInstallHelp() {
  document.querySelector("#installHelpBtn").addEventListener("click", () => goToPage("install"));
}

function bindAnalysis() {
  document.querySelector("#analysisForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = collectInput();
    const decisions = evaluate(input);
    state.history.unshift(...decisions);
    state.history = state.history.slice(0, 100);
    saveState();
    renderAll();
    goToPage("home");
    showToast(decisions.some(d => d.status === "allowed") ? "Sinal aprovado encontrado." : "Nenhum sinal aprovado. Entrada bloqueada.");
  });

  document.querySelector("#clearFormBtn").addEventListener("click", () => {
    document.querySelector("#analysisForm").reset();
    setCurrentTime();
    state.selectedScores = [];
    saveState();
    renderScoreTags();
    showToast("Formulário limpo.");
  });
}

function collectInput() {
  const metrics = {};
  MARKETS.forEach(market => {
    metrics[market.id] = {
      odd: 0,
      backtestPercent: 0,
      maximaSemBater: 0
    };
  });

  document.querySelectorAll("[data-market]").forEach(input => {
    const market = input.dataset.market;
    const field = input.dataset.field;
    metrics[market][field] = Number(input.value || 0);
  });

  const timeValue = document.querySelector("#analysisTime").value || "00:00";
  const [hour, minute] = timeValue.split(":").map(Number);
  const date = new Date();
  date.setHours(hour, minute, 0, 0);

  return {
    league: document.querySelector("#league").value.trim() || "Todas as ligas",
    homeTeam: document.querySelector("#homeTeam").value.trim(),
    awayTeam: document.querySelector("#awayTeam").value.trim(),
    analysisDate: date,
    confirmations: Number(document.querySelector("#confirmations").value || 0),
    favoriteRankDiff: Number(document.querySelector("#favoriteRankDiff").value || 0),
    selectedScoreTags: new Set(state.selectedScores),
    metrics
  };
}

function evaluate(input) {
  const block = globalRiskBlock(input);
  if (block) return [block];

  const decisions = [];

  for (const rule of RULES) {
    if (rule.status === "Bloqueado") continue;

    const metrics = input.metrics[rule.market];
    if (!metrics || metrics.odd <= 0) continue;

    const countTodayForRobot = state.history.filter(item => item.robotCode === rule.code && item.dateKey === todayKey()).length;
    const validation = validate(rule, metrics, input, countTodayForRobot);

    if (validation.isAllowed) {
      decisions.push({
        id: crypto.randomUUID(),
        status: "allowed",
        robotCode: rule.code,
        robotName: rule.name,
        market: rule.market,
        marketLabel: marketLabel(rule.market),
        league: input.league,
        match: `${input.homeTeam || "Mandante"} x ${input.awayTeam || "Visitante"}`,
        odd: metrics.odd,
        stakePercent: Math.min(rule.stakePercent, state.bankroll.baseStakePercent),
        reasons: validation.reasons,
        createdAt: new Date().toISOString(),
        dateKey: todayKey(),
        priority: rule.priority
      });
    }
  }

  decisions.sort((a, b) => a.priority - b.priority || a.odd - b.odd);

  if (decisions.length === 0) {
    return [{
      id: crypto.randomUUID(),
      status: "blocked",
      robotCode: "SEM SINAL",
      robotName: "Nenhum robô validado",
      market: null,
      marketLabel: "Sem mercado",
      league: input.league,
      match: `${input.homeTeam || "Mandante"} x ${input.awayTeam || "Visitante"}`,
      odd: null,
      stakePercent: 0,
      reasons: [
        "Nenhum mercado passou simultaneamente por odd, backtest, janela, máxima sem bater, placares e confirmações.",
        "Melhor decisão: não entrar."
      ],
      createdAt: new Date().toISOString(),
      dateKey: todayKey(),
      priority: 999
    }];
  }

  return decisions.slice(0, 3);
}

function globalRiskBlock(input) {
  const bank = state.bankroll;
  const reasons = [];

  if (bank.dailyPnlUnits <= -Math.abs(bank.stopLossUnits)) reasons.push("Stop loss diário atingido.");
  if (bank.dailyPnlUnits >= Math.abs(bank.stopGainUnits)) reasons.push("Stop gain diário atingido. Proteja o lucro.");
  if (bank.consecutiveReds >= 2) reasons.push("Bloqueio anti-tilt: 2 reds consecutivos.");
  if (bank.entriesToday >= bank.maxEntriesPerDay) reasons.push("Limite máximo de entradas no dia atingido.");

  if (reasons.length === 0) return null;

  return {
    id: crypto.randomUUID(),
    status: "blocked",
    robotCode: "R12",
    robotName: "Anti-Tilt / Gestão de Banca",
    market: null,
    marketLabel: "Bloqueio",
    league: input.league,
    match: `${input.homeTeam || "Mandante"} x ${input.awayTeam || "Visitante"}`,
    odd: null,
    stakePercent: 0,
    reasons: [...reasons, "Entrada bloqueada pelo controle de risco."],
    createdAt: new Date().toISOString(),
    dateKey: todayKey(),
    priority: 0
  };
}

function validate(rule, metrics, input, countTodayForRobot) {
  const reasons = [];

  if (metrics.odd < rule.minOdd || metrics.odd > rule.maxOdd) {
    return { isAllowed: false, reasons: [`Odd fora da faixa ${rule.minOdd.toFixed(2)}–${rule.maxOdd.toFixed(2)}.`] };
  }
  reasons.push(`Odd dentro da faixa: ${metrics.odd.toFixed(2)}.`);

  if (metrics.backtestPercent < rule.minBacktestPercent) {
    return { isAllowed: false, reasons: [`Backtest abaixo do mínimo de ${rule.minBacktestPercent}%.`] };
  }
  reasons.push(`Backtest aprovado: ${metrics.backtestPercent.toFixed(1)}%.`);

  if (metrics.maximaSemBater > rule.maxMaximaSemBater) {
    return { isAllowed: false, reasons: ["Máxima sem bater acima do limite do robô."] };
  }
  reasons.push(`Máxima sem bater sob controle: ${metrics.maximaSemBater}.`);

  if (!rule.allowedWindows.some(([start, end]) => containsHour(input.analysisDate, start, end))) {
    return { isAllowed: false, reasons: [`Fora da janela operacional: ${windowsLabel(rule.allowedWindows)}.`] };
  }
  reasons.push(`Janela operacional validada: ${windowsLabel(rule.allowedWindows)}.`);

  if (input.confirmations < rule.minConfirmations) {
    return { isAllowed: false, reasons: [`Confirmações insuficientes. Mínimo: ${rule.minConfirmations}.`] };
  }
  reasons.push(`Confirmações suficientes: ${input.confirmations}.`);

  if (!hasIntersection(input.selectedScoreTags, rule.allowedScoreTags)) {
    return { isAllowed: false, reasons: ["Perfil de placares incompatível com o mercado."] };
  }
  reasons.push("Perfil de placares compatível.");

  if (rule.requiresFavoriteEdge && input.favoriteRankDiff < 2) {
    return { isAllowed: false, reasons: ["Ranking não mostra vantagem mínima do favorito."] };
  }

  if (rule.requiresFavoriteEdge) {
    reasons.push("Vantagem de ranking validada.");
  }

  if (rule.status === "Restrito" && state.bankroll.dailyPnlUnits < 0) {
    return { isAllowed: false, reasons: ["Robô restrito bloqueado porque o dia está negativo."] };
  }

  if (rule.status === "Restrito") {
    reasons.push("Robô restrito liberado porque o dia não está negativo.");
  }

  if (countTodayForRobot >= rule.maxSignalsPerDay) {
    return { isAllowed: false, reasons: ["Limite diário do robô atingido."] };
  }
  reasons.push("Limite diário do robô disponível.");

  return { isAllowed: true, reasons };
}

function containsHour(date, start, end) {
  const hour = date.getHours();
  return hour >= start && hour < end;
}

function hasIntersection(a, b) {
  for (const item of a) if (b.has(item)) return true;
  return false;
}

function bindBankroll() {
  renderBankrollForm();

  document.querySelector("#saveBankrollBtn").addEventListener("click", () => {
    state.bankroll.balance = Number(document.querySelector("#bankBalance").value || 0);
    state.bankroll.baseStakePercent = Number(document.querySelector("#bankStake").value || 1);
    state.bankroll.stopLossUnits = Number(document.querySelector("#bankStopLoss").value || 3);
    state.bankroll.stopGainUnits = Number(document.querySelector("#bankStopGain").value || 4);
    state.bankroll.maxEntriesPerDay = Number(document.querySelector("#bankMaxEntries").value || 6);
    saveState();
    renderAll();
    showToast("Gestão de banca salva.");
  });

  document.querySelector("#greenBtn").addEventListener("click", () => {
    state.bankroll.dailyPnlUnits += 1;
    state.bankroll.consecutiveReds = 0;
    state.bankroll.entriesToday += 1;
    saveState();
    renderAll();
    showToast("Green registrado.");
  });

  document.querySelector("#redBtn").addEventListener("click", () => {
    state.bankroll.dailyPnlUnits -= 1;
    state.bankroll.consecutiveReds += 1;
    state.bankroll.entriesToday += 1;
    saveState();
    renderAll();
    showToast("Red registrado.");
  });

  document.querySelector("#resetDayBtn").addEventListener("click", () => {
    state.bankroll.dailyPnlUnits = 0;
    state.bankroll.consecutiveReds = 0;
    state.bankroll.entriesToday = 0;
    state.bankroll.dateKey = todayKey();
    saveState();
    renderAll();
    showToast("Dia resetado.");
  });

  document.querySelector("#clearHistoryBtn").addEventListener("click", () => {
    state.history = [];
    saveState();
    renderAll();
    showToast("Histórico limpo.");
  });
}

function renderBankrollForm() {
  document.querySelector("#bankBalance").value = state.bankroll.balance;
  document.querySelector("#bankStake").value = state.bankroll.baseStakePercent;
  document.querySelector("#bankStopLoss").value = state.bankroll.stopLossUnits;
  document.querySelector("#bankStopGain").value = state.bankroll.stopGainUnits;
  document.querySelector("#bankMaxEntries").value = state.bankroll.maxEntriesPerDay;
}

function renderAll() {
  renderHome();
  renderBankrollStats();
  renderHistory();
}

function renderHome() {
  const unit = state.bankroll.balance * state.bankroll.baseStakePercent / 100;
  document.querySelector("#homeBalance").textContent = currency(state.bankroll.balance);
  document.querySelector("#homeUnit").textContent = currency(unit);
  document.querySelector("#homePnl").textContent = formatUnits(state.bankroll.dailyPnlUnits);
  document.querySelector("#homeEntries").textContent = String(state.bankroll.entriesToday);

  const risks = [];
  if (state.bankroll.dailyPnlUnits <= -Math.abs(state.bankroll.stopLossUnits)) risks.push(["risk-block", "Stop loss atingido"]);
  if (state.bankroll.dailyPnlUnits >= Math.abs(state.bankroll.stopGainUnits)) risks.push(["risk-warn", "Stop gain atingido"]);
  if (state.bankroll.consecutiveReds >= 2) risks.push(["risk-block", "Anti-tilt ativo"]);
  if (state.bankroll.entriesToday >= state.bankroll.maxEntriesPerDay) risks.push(["risk-block", "Limite de entradas atingido"]);
  if (risks.length === 0) risks.push(["risk-ok", "Operação liberada dentro da gestão"]);

  document.querySelector("#riskStatus").innerHTML = risks.map(([klass, label]) => `<span class="risk-pill ${klass}">${label}</span>`).join("");

  const last = state.history[0];
  document.querySelector("#lastDecision").innerHTML = last ? decisionHTML(last) : "Nenhuma análise feita ainda.";
}

function renderBankrollStats() {
  const unit = state.bankroll.balance * state.bankroll.baseStakePercent / 100;
  document.querySelector("#bankUnit").textContent = currency(unit);
  document.querySelector("#bankPnl").textContent = formatUnits(state.bankroll.dailyPnlUnits);
  document.querySelector("#bankReds").textContent = String(state.bankroll.consecutiveReds);
  document.querySelector("#bankEntries").textContent = String(state.bankroll.entriesToday);
}

function renderHistory() {
  const container = document.querySelector("#historyList");
  container.innerHTML = state.history.length
    ? state.history.map(decisionHTML).join("")
    : `<article class="card empty-state">Nenhum sinal analisado ainda.</article>`;
}

function decisionHTML(decision) {
  const statusClass = decision.status === "allowed" ? "status-allowed" : "status-blocked";
  const statusText = decision.status === "allowed" ? "ENTRADA PERMITIDA" : "BLOQUEADO";
  const created = new Date(decision.createdAt);
  const dateLabel = created.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
  const odd = decision.odd ? Number(decision.odd).toFixed(2) : "-";

  return `
    <article class="decision-card">
      <div class="decision-head">
        <div>
          <div class="decision-title">${decision.robotCode} • ${decision.robotName}</div>
          <div class="decision-subtitle">${decision.marketLabel} • ${decision.league}</div>
        </div>
        <span class="status-pill ${statusClass}">${statusText}</span>
      </div>
      <div>${decision.match || "Jogo não informado"}</div>
      <div class="decision-meta">
        <span>Odd: ${odd}</span>
        <span>Stake: ${Number(decision.stakePercent || 0).toFixed(2)}%</span>
        <span>Data: ${dateLabel}</span>
        <span>Prioridade: ${decision.priority}</span>
      </div>
      <ul class="reasons">
        ${decision.reasons.map(reason => `<li>${escapeHTML(reason)}</li>`).join("")}
      </ul>
    </article>
  `;
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.addEventListener("DOMContentLoaded", init);
