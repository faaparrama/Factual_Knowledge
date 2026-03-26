// ===== CONFIGURATION =====
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwncGus-gzB6kd3Mkxtz7w0tFY8kdQojgObyNyzn8kTAaH5aFLDiD_F7R7oQdQlT5i9/exec";

// ===== APP STATE =====
const state = {
    sessionId: 'session-' + Date.now() + Math.floor(Math.random() * 1000),
    screen: 'welcome',
    currentDomain: 'all',
    currentStatement: null,
    phase: 0, // 0=none, 1=student prediction, 2=actual classification
    phase1Pos: null,
    phase2Pos: null,
    results: [],
    completed: new Set(),

    // Language Lab
    langResults: [],
    currentLangPhraseIdx: 0
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderRefDots();
    renderLegendConcepts();
    renderStatements();
    setupDomainTabs();
    setupDragDrop();
    setupCustomStatement();
    setupLanguageLab();

    document.getElementById('btn-start').addEventListener('click', startActivity);
    document.getElementById('btn-next').addEventListener('click', closeFeedback);
    document.getElementById('btn-restart').addEventListener('click', restart);

    document.getElementById('btn-finish-early').addEventListener('click', finishActivityEarly);
    document.getElementById('btn-lang-next').addEventListener('click', nextLanguagePhrase);

    // Log app started
    sendToGoogleSheet('APP_STARTED', {});
});

function startActivity() {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('activity-screen').style.display = 'block';
    updatePhaseIndicator();
    sendToGoogleSheet('ACTIVITY_STARTED', {});
}

// ===== DATA LOGGING =====
async function sendToGoogleSheet(action, dataObj) {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL === "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE") return;

    const payload = {
        timestamp: new Date().toISOString(),
        sessionId: state.sessionId,
        action: action,
        ...dataObj
    };

    try {
        await fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    } catch (e) {
        console.error("Failed to send data to Google Sheets", e);
    }
}

// ===== CUSTOM STATEMENTS =====
function setupCustomStatement() {
    const btnOpen = document.getElementById('btn-custom-stmt');
    const modal = document.getElementById('custom-stmt-modal');
    const btnCancel = document.getElementById('btn-cancel-custom');
    const btnSave = document.getElementById('btn-save-custom');
    const inputTextArea = document.getElementById('custom-stmt-text');
    const inputDomain = document.getElementById('custom-stmt-domain');

    btnOpen.addEventListener('click', () => {
        modal.classList.add('visible');
        inputTextArea.value = '';
    });

    btnCancel.addEventListener('click', () => {
        modal.classList.remove('visible');
    });

    btnSave.addEventListener('click', () => {
        const text = inputTextArea.value.trim();
        if (!text) return;

        const domain = inputDomain.value;
        const newId = 'cust-' + Date.now();

        const customStmt = {
            id: newId,
            domain: domain,
            text: text,
            category: 'User Custom Statement',
            isCustom: true // Flag to handle evaluation specially
        };

        STATEMENTS.unshift(customStmt); // Add to beginning
        modal.classList.remove('visible');

        // Switch to the newly added domain if not on 'all'
        if (state.currentDomain !== 'all' && state.currentDomain !== domain) {
            document.querySelectorAll('.domain-tab').forEach(t => {
                t.classList.remove('active');
                if (t.dataset.domain === domain) t.classList.add('active');
                if (t.dataset.domain === 'all' && !document.querySelector(`.domain-tab[data-domain="${domain}"]`)) {
                    document.querySelector('.domain-tab[data-domain="all"]').classList.add('active');
                    state.currentDomain = 'all';
                } else if (t.dataset.domain === domain) {
                    state.currentDomain = domain;
                }
            });
        }

        renderStatements();
        sendToGoogleSheet('CUSTOM_STATEMENT_CREATED', { statementText: text, domain: domain });
    });
}

// ===== REFERENCE DOTS =====
function renderRefDots() {
    const canvas = document.getElementById('quadrant-canvas');
    REF_CONCEPTS.forEach(c => {
        const dot = document.createElement('div');
        dot.className = 'ref-dot';
        dot.style.left = (c.x * 100) + '%';
        dot.style.bottom = (c.y * 100) + '%';
        dot.style.backgroundColor = c.color;
        dot.title = c.name;
        dot.addEventListener('mouseenter', (e) => showRefTooltip(e, c.name));
        dot.addEventListener('mouseleave', hideRefTooltip);
        canvas.appendChild(dot);
    });
}

function showRefTooltip(e, name) {
    const tooltip = document.getElementById('ref-tooltip');
    tooltip.textContent = name;
    tooltip.style.display = 'block';
    const containerRect = document.querySelector('.quadrant-container').getBoundingClientRect();
    const canvasRect = document.getElementById('quadrant-canvas').getBoundingClientRect();

    // Relative to the container
    let leftPos = (e.clientX - containerRect.left + 15);
    let topPos = (e.clientY - containerRect.top - 15);

    tooltip.style.left = leftPos + 'px';
    tooltip.style.top = topPos + 'px';
    tooltip.style.bottom = 'auto';
}

function hideRefTooltip() {
    document.getElementById('ref-tooltip').style.display = 'none';
}

function renderLegendConcepts() {
    const container = document.getElementById('legend-concepts');
    if (!container) return;
    container.innerHTML = '';
    REF_CONCEPTS.forEach(c => {
        const item = document.createElement('div');
        item.className = 'legend-concept-item';
        item.innerHTML = `
      <div class="legend-concept-dot" style="background:${c.color}"></div>
      <div class="legend-concept-info">
        <div class="lc-name">${c.name}</div>
        <div class="lc-desc">${c.desc}</div>
      </div>
    `;
        container.appendChild(item);
    });
}

// ===== STATEMENT CARDS =====
function renderStatements() {
    const list = document.getElementById('statement-list');
    list.innerHTML = '';
    const filtered = state.currentDomain === 'all'
        ? STATEMENTS
        : STATEMENTS.filter(s => s.domain === state.currentDomain);

    filtered.forEach(s => {
        const card = document.createElement('div');
        card.className = 'statement-card' + (state.completed.has(s.id) ? ' completed' : '');
        card.dataset.id = s.id;
        card.draggable = true;

        const badgeClass = `badge-${s.domain}`;
        const domainLabels = {
            'science': 'Science',
            'math': 'Math',
            'ela': 'ELA',
            'social-studies': 'Soc. Studies',
            'music': 'Music',
            'pe': 'PE / Health',
            'other': 'Other'
        };
        const domainLabel = domainLabels[s.domain] || s.domain;

        // Visual indicator if custom
        const customBadge = s.isCustom ? '<span style="color:#b8860b; font-weight:bold; font-size:0.6rem; margin-left:5px;">[CUSTOM]</span>' : '';

        card.innerHTML = `
      <span class="domain-badge ${badgeClass}">${domainLabel}</span>${customBadge}
      <div class="statement-text">${s.text}</div>
    `;

        card.addEventListener('dragstart', onDragStart);
        card.addEventListener('dragend', onDragEnd);
        card.addEventListener('click', () => onCardClick(s.id));
        list.appendChild(card);
    });
}

function setupDomainTabs() {
    document.querySelectorAll('.domain-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.domain-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.currentDomain = tab.dataset.domain;
            renderStatements();
        });
    });
}

// ===== DRAG & DROP =====
let dragId = null;

function onDragStart(e) {
    dragId = e.target.closest('.statement-card').dataset.id;
    e.target.closest('.statement-card').classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function onDragEnd(e) {
    e.target.closest('.statement-card')?.classList.remove('dragging');
}

function setupDragDrop() {
    const canvas = document.getElementById('quadrant-canvas');

    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
        canvas.classList.add('drag-over');
    });

    canvas.addEventListener('dragleave', () => {
        canvas.classList.remove('drag-over');
    });

    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        canvas.classList.remove('drag-over');
        if (!dragId) return;
        const MathX = doMathPlacement(canvas, e.clientX, e.clientY);
        handlePlacement(dragId, MathX.x, MathX.y);
        dragId = null;
    });

    canvas.addEventListener('click', (e) => {
        if (!state.currentStatement) return;
        const MathX = doMathPlacement(canvas, e.clientX, e.clientY);
        handlePlacement(state.currentStatement, MathX.x, MathX.y);
    });
}

function doMathPlacement(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = 1 - (clientY - rect.top) / rect.height;
    return { x, y };
}

function onCardClick(id) {
    if (state.completed.has(id)) return;
    if (state.phase === 0 || (state.currentStatement && state.currentStatement !== id)) {
        state.currentStatement = id;
        state.phase = 1;
        updatePhaseIndicator();
        document.querySelectorAll('.statement-card').forEach(c => c.style.outline = 'none');
        const card = document.querySelector(`.statement-card[data-id="${id}"]`);
        if (card) card.style.outline = '2px solid var(--accent-maroon-light)';
    }
}

// ===== PLACEMENT LOGIC =====
function handlePlacement(id, x, y) {
    x = Math.max(0, Math.min(1, x));
    y = Math.max(0, Math.min(1, y));

    const stmt = STATEMENTS.find(s => s.id === id);
    if (!stmt || state.completed.has(id)) return;

    if (state.phase === 0 || state.phase === 1) {
        state.currentStatement = id;
        state.phase1Pos = { x, y };
        showDropMarker(x, y, 'phase1');
        state.phase = 2;
        updatePhaseIndicator();
    } else if (state.phase === 2 && state.currentStatement === id) {
        state.phase2Pos = { x, y };
        showDropMarker(x, y, 'phase2');
        state.phase = 0;
        evaluateAndShowFeedback(stmt);
    }
}

function showDropMarker(x, y, phaseClass) {
    const canvas = document.getElementById('quadrant-canvas');
    const marker = document.createElement('div');
    marker.className = `drop-marker ${phaseClass}`;
    marker.style.left = (x * 100) + '%';
    marker.style.bottom = (y * 100) + '%';
    marker.style.display = 'block';
    marker.dataset.temp = 'true';
    canvas.appendChild(marker);
}

function clearTempMarkers() {
    document.querySelectorAll('.drop-marker[data-temp]').forEach(m => m.remove());
}

// ===== EVALUATION & FEEDBACK =====
function evaluateAndShowFeedback(stmt) {
    const p1Quad = getQuadrantKey(state.phase1Pos.x, state.phase1Pos.y);
    const p2Quad = getQuadrantKey(state.phase2Pos.x, state.phase2Pos.y);

    let result = {
        id: stmt.id,
        isCustom: stmt.isCustom || false,
        domain: stmt.domain,
        phase1Quad: p1Quad,
        phase2Quad: p2Quad
    };

    const overlay = document.getElementById('feedback-overlay');
    const accuracyBadge = document.getElementById('accuracy-badge');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackCat = document.getElementById('feedback-category');
    const feedbackStmt = document.getElementById('feedback-statement');
    const piPrediction = document.getElementById('pi-prediction');
    const piClassification = document.getElementById('pi-classification');
    const piCorrectLabel = document.querySelectorAll('.placement-item')[2];
    const feedbackExplanation = document.getElementById('feedback-explanation');
    const feedbackCitation = document.getElementById('feedback-citation');
    const ccSection = document.getElementById('cc-section');

    if (stmt.isCustom) {
        // Handle Custom Statement
        result.correctQuad = "N/A";
        result.p2Correct = false;
        result.p1MatchesCorrect = false;

        accuracyBadge.className = 'accuracy-badge adjacent';
        accuracyBadge.textContent = '✎';
        feedbackTitle.textContent = 'Custom Statement Recorded';
        feedbackCat.textContent = stmt.category;
        feedbackStmt.textContent = '"' + stmt.text + '"';

        piPrediction.textContent = formatQuadrant(p1Quad);
        piClassification.textContent = formatQuadrant(p2Quad);
        piCorrectLabel.style.display = 'none'; // Hide correct answer box

        feedbackExplanation.textContent = `You predicted your students would place this in the ${formatQuadrant(p1Quad)} quadrant, but you personally mapped it to ${formatQuadrant(p2Quad)}. \n\nConsider: What specific evidence currently supports your categorization? How would you design an activity to help a student transition from your predicted placement to the actual placement using the Posner model of conceptual change?`;

        feedbackCitation.textContent = "Self-generated claim";
        ccSection.style.display = 'block';
    } else {
        // Standard Statement
        const correctQuad = getQuadrantKey(stmt.correctX, stmt.correctY);
        const p2Correct = p2Quad === correctQuad;
        const p1MatchesCorrect = p1Quad === correctQuad;
        const p2Adjacent = isAdjacent(p2Quad, correctQuad);

        result.correctQuad = correctQuad;
        result.p2Correct = p2Correct;
        result.p1MatchesCorrect = p1MatchesCorrect;

        if (p2Correct) {
            accuracyBadge.className = 'accuracy-badge correct';
            accuracyBadge.textContent = '✓';
            feedbackTitle.textContent = 'Correct Classification!';
        } else if (p2Adjacent) {
            accuracyBadge.className = 'accuracy-badge adjacent';
            accuracyBadge.textContent = '~';
            feedbackTitle.textContent = 'Close — Adjacent Quadrant';
        } else {
            accuracyBadge.className = 'accuracy-badge incorrect';
            accuracyBadge.textContent = '✗';
            feedbackTitle.textContent = 'Incorrect Quadrant';
        }

        feedbackCat.textContent = stmt.category;
        feedbackStmt.textContent = '"' + stmt.text + '"';
        piPrediction.textContent = formatQuadrant(p1Quad);
        piClassification.textContent = formatQuadrant(p2Quad);

        piCorrectLabel.style.display = 'block'; // Show correct answer box
        document.getElementById('pi-correct').textContent = formatQuadrant(correctQuad);

        feedbackExplanation.textContent = stmt.explanation;
        feedbackCitation.textContent = stmt.citation;

        if (stmt.showCC) {
            ccSection.style.display = 'block';
        } else {
            ccSection.style.display = 'none';
        }

        showDropMarker(stmt.correctX, stmt.correctY, 'correct');
    }

    state.results.push(result);
    state.completed.add(stmt.id);

    // Send to Google Sheets
    sendToGoogleSheet('STATEMENT_PLACED', result);

    overlay.classList.add('visible');
    updateStats();
    renderStatements();
}

function closeFeedback() {
    document.getElementById('feedback-overlay').classList.remove('visible');
    clearTempMarkers();
    state.currentStatement = null;
    state.phase = 0;
    state.phase1Pos = null;
    state.phase2Pos = null;
    updatePhaseIndicator();

    // Custom check - ignore custom stmts for "done" percentage threshold, or just if all standard ones are done
    const standardCompleted = Array.from(state.completed).filter(id => !id.startsWith('cust-')).length;
    const standardTotal = STATEMENTS.filter(s => !s.isCustom).length;

    // Enable Finish Early button once they complete at least 2 items
    if (state.completed.size >= 2) {
        document.getElementById('btn-finish-early').style.display = 'inline-block';
    }

    if (standardCompleted >= standardTotal) {
        startLanguageLab();
    }
}

// ===== HELPER FUNCS =====
function getQuadrantKey(x, y) {
    if (x < 0.5 && y >= 0.5) return "LT-HC";
    if (x >= 0.5 && y >= 0.5) return "HT-HC";
    if (x < 0.5 && y < 0.5) return "LT-LC";
    return "HT-LC";
}

function isAdjacent(q1, q2) {
    const adj = {
        'LT-HC': ['HT-HC', 'LT-LC'],
        'HT-HC': ['LT-HC', 'HT-LC'],
        'LT-LC': ['LT-HC', 'HT-LC'],
        'HT-LC': ['HT-HC', 'LT-LC']
    };
    return adj[q1]?.includes(q2);
}

function formatQuadrant(key) {
    const map = {
        'LT-HC': 'Low Truth / High Conf.',
        'HT-HC': 'High Truth / High Conf.',
        'LT-LC': 'Low Truth / Low Conf.',
        'HT-LC': 'High Truth / Low Conf.'
    };
    return map[key] || key;
}

function updatePhaseIndicator() {
    const label = document.getElementById('phase-label');
    const instruction = document.getElementById('phase-instruction');

    if (state.phase === 0 || !state.currentStatement) {
        label.textContent = 'Getting Started';
        instruction.textContent = 'Select a statement card from the left, then click on the quadrant.';
    } else if (state.phase === 1) {
        label.textContent = 'Phase 1 — Student Prediction';
        instruction.textContent = 'Where would your future students place this claim? Click or drop on the map.';
    } else if (state.phase === 2) {
        label.textContent = 'Phase 2 — Actual Classification';
        instruction.textContent = 'Now, where does this claim ACTUALLY belong based on evidence? Click or drop on the map.';
    }
}

function updateStats() {
    // Only base accuracy on standard non-custom statements
    const standardResults = state.results.filter(r => !r.isCustom);
    const total = state.results.length;
    const correct = standardResults.filter(r => r.p2Correct).length;
    const pct = standardResults.length > 0 ? Math.round((correct / standardResults.length) * 100) : 0;

    const standardTotalCount = STATEMENTS.filter(s => !s.isCustom).length;
    const standardCompletedCount = standardResults.length;

    document.getElementById('stat-completed').textContent = total;
    document.getElementById('stat-accuracy').textContent = pct + '%';

    const progress = standardTotalCount > 0 ? (standardCompletedCount / standardTotalCount) * 100 : 0;
    document.getElementById('progress-fill').style.width = Math.min(100, progress) + '%';
}

// ===== LANGUAGE LAB =====
function finishActivityEarly() {
    startLanguageLab();
}

function startLanguageLab() {
    document.getElementById('activity-screen').style.display = 'none';
    document.getElementById('language-screen').style.display = 'block';

    sendToGoogleSheet('LANGUAGE_LAB_STARTED', {});

    document.getElementById('lang-completed').textContent = "0";
    document.getElementById('lang-accuracy').textContent = "—";
    document.getElementById('lang-progress-fill').style.width = "0%";

    loadLanguagePhrase(0);
}

function setupLanguageLab() {
    const choices = document.querySelectorAll('.lang-choice');
    choices.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const quadrant = btn.dataset.quadrant;
            evaluateLanguagePhrase(quadrant, btn);
        });
    });
}

function loadLanguagePhrase(idx) {
    if (idx >= EPISTEMIC_PHRASES.length) {
        showSummary();
        return;
    }

    state.currentLangPhraseIdx = idx;
    const phraseObj = EPISTEMIC_PHRASES[idx];

    document.getElementById('lang-phrase-number').textContent = `${idx + 1} of ${EPISTEMIC_PHRASES.length}`;
    document.getElementById('lang-phrase-text').textContent = `"${phraseObj.phrase}"`;
    document.getElementById('lang-scenario').innerHTML = `<strong>Context Scenario:</strong><br>${phraseObj.scenario}`;

    // Reset buttons
    document.querySelectorAll('.lang-choice').forEach(b => {
        b.className = 'lang-choice'; // reset classes
        b.disabled = false;
    });

    // Reset feedback area
    document.getElementById('lang-feedback-panel').innerHTML = `
        <div class="lang-feedback-placeholder">
          <div class="lang-feedback-icon">💬</div>
          <p>Select a quadrant to see feedback on how the language maps to epistemic categories.</p>
        </div>
    `;
}

function evaluateLanguagePhrase(selectedQuadrant, btnClicked) {
    const phraseObj = EPISTEMIC_PHRASES[state.currentLangPhraseIdx];
    const isCorrect = selectedQuadrant === phraseObj.correctQuadrant;

    // Lock buttons
    document.querySelectorAll('.lang-choice').forEach(b => b.disabled = true);

    // Highlight correct & incorrect
    if (isCorrect) {
        btnClicked.classList.add('selected-correct');
    } else {
        btnClicked.classList.add('selected-incorrect');
        // also highlight the actual correct answer
        document.querySelector(`.lang-choice[data-quadrant="${phraseObj.correctQuadrant}"]`).classList.add('correct-answer');
    }

    // Log result
    const langResult = {
        phraseId: phraseObj.id,
        phrase: phraseObj.phrase,
        selectedQuad: selectedQuadrant,
        correctQuad: phraseObj.correctQuadrant,
        isCorrect: isCorrect
    };
    state.langResults.push(langResult);

    sendToGoogleSheet('LANGUAGE_PHRASE_ANSWERED', langResult);

    // Show feedback panel in the layout
    const panel = document.getElementById('lang-feedback-panel');
    panel.innerHTML = `
        <div style="animation: fadeIn 0.4s ease; width:100%;">
            <h3 style="color:${isCorrect ? 'var(--accent-green)' : 'var(--accent-red)'}; margin-bottom: 10px;">
                ${isCorrect ? '✓ Correct Alignment' : '✗ Misaligned Language'}
            </h3>
            <div style="margin-bottom:15px; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">
                <p><strong>Your mapped quadrant:</strong> ${formatQuadrant(selectedQuadrant)}</p>
                ${!isCorrect ? `<p><strong>Actual quadrant:</strong> ${formatQuadrant(phraseObj.correctQuadrant)}</p>` : ''}
            </div>
            
            <div style="background: var(--bg-primary); padding: 15px; border-radius: 8px; border-left: 3px solid var(--accent-blue); margin-bottom: 15px;">
                <p style="font-size: 0.85rem; line-height: 1.6; color: var(--text-primary); margin:0;">
                    ${phraseObj.explanation}
                </p>
            </div>
            
            <div style="font-size: 0.8rem; background: rgba(36, 113, 163, 0.05); padding: 10px; border-radius: 6px;">
                <strong style="color:var(--accent-blue); display:block; margin-bottom: 5px;">When is this language appropriate?</strong>
                ${phraseObj.appropriateWhen}
            </div>
            
            <button class="btn-next" style="width: 100%; margin-top: 20px;" onclick="nextLanguagePhrase()">Next Phrase →</button>
        </div>
    `;

    // Also use the modal overlay for consistency if preferred, but doing it in-place in the UI is cleaner.
    // I will use in-place as implemented above, and hide the overlay logic just in case.

    updateLangStats();
}

function updateLangStats() {
    const total = state.langResults.length;
    const correct = state.langResults.filter(r => r.isCorrect).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    document.getElementById('lang-completed').textContent = total;
    document.getElementById('lang-accuracy').textContent = pct + '%';
    document.getElementById('lang-progress-fill').style.width = ((total / EPISTEMIC_PHRASES.length) * 100) + '%';
}

function nextLanguagePhrase() {
    loadLanguagePhrase(state.currentLangPhraseIdx + 1);
}

// ===== SUMMARY SCREEN =====
function showSummary() {
    document.getElementById('activity-screen').style.display = 'none';
    document.getElementById('language-screen').style.display = 'none';
    document.getElementById('summary-screen').style.display = 'block';

    // Quadrant Classification
    const standardResults = state.results.filter(r => !r.isCustom);
    const total = standardResults.length;
    const correct = standardResults.filter(r => r.p2Correct).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    document.getElementById('overall-score').textContent = pct + '%';
    document.getElementById('overall-label').textContent = `${correct} of ${total} standard claims manually classified correctly`;

    // Epistemic Awareness
    const aware = standardResults.filter(r => r.p1MatchesCorrect).length;
    const awarePct = total > 0 ? Math.round((aware / total) * 100) : 0;
    document.getElementById('awareness-score').textContent = awarePct + '%';
    document.getElementById('awareness-label').textContent = `${aware} predictions matched accurate actual locations`;

    // Language Lab Accuracy
    const langTotal = state.langResults.length;
    const langCorrect = state.langResults.filter(r => r.isCorrect).length;
    const langPct = langTotal > 0 ? Math.round((langCorrect / langTotal) * 100) : 0;
    document.getElementById('lang-lab-score').textContent = langPct + '%';
    document.getElementById('lang-lab-label').textContent = `${langCorrect} of ${langTotal} phrases mapped to correct quadrant`;

    // Domain breakdown (only standard results)
    renderBreakdown('domain-breakdown', ['science', 'math', 'ela', 'social-studies', 'music', 'pe'],
        d => {
            const map = { 'science': 'Science', 'math': 'Math', 'ela': 'ELA', 'social-studies': 'Soc. Studies', 'music': 'Music', 'pe': 'PE' };
            return map[d] || d;
        },
        d => standardResults.filter(r => r.domain === d),
        d => standardResults.filter(r => r.domain === d && r.p2Correct),
        ['#3498db', '#9b59b6', '#1abc9c', '#e67e22', '#e74c3c', '#2ecc71']
    );

    // Quadrant breakdown
    renderBreakdown('quadrant-breakdown', ['LT-HC', 'HT-HC', 'LT-LC', 'HT-LC'],
        q => formatQuadrant(q),
        q => standardResults.filter(r => r.correctQuad === q),
        q => standardResults.filter(r => r.correctQuad === q && r.p2Correct),
        ['#e74c3c', '#2ecc71', '#3498db', '#f1c40f']
    );

    sendToGoogleSheet('SESSION_COMPLETED', {
        classificationAccuracy: pct,
        epistemicAwareness: awarePct,
        languageAccuracy: langPct
    });
}

function renderBreakdown(containerId, keys, labelFn, totalFn, correctFn, colors) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    keys.forEach((key, i) => {
        const totalItems = totalFn(key);
        // Only show row if they answered at least one in this domain/category
        if (totalItems.length === 0) return;

        const correctItems = correctFn(key);
        const pct = Math.round((correctItems.length / totalItems.length) * 100);

        const row = document.createElement('div');
        row.className = 'breakdown-row';
        row.innerHTML = `
      <span class="breakdown-label">${labelFn(key)}</span>
      <div class="breakdown-bar">
        <div class="breakdown-fill" style="width:${pct}%;background:${colors[i % colors.length]}"></div>
      </div>
      <span class="breakdown-value">${pct}%</span>
    `;
        container.appendChild(row);
    });
}

function restart() {
    state.sessionId = 'session-' + Date.now();
    state.screen = 'welcome';
    state.currentDomain = 'all';
    state.currentStatement = null;
    state.phase = 0;
    state.phase1Pos = null;
    state.phase2Pos = null;
    state.results = [];
    state.langResults = [];
    state.currentLangPhraseIdx = 0;
    state.completed = new Set();

    // Also remove custom statements from STATEMENTS array
    for (let i = STATEMENTS.length - 1; i >= 0; i--) {
        if (STATEMENTS[i].isCustom) {
            STATEMENTS.splice(i, 1);
        }
    }

    document.getElementById('summary-screen').style.display = 'none';
    document.getElementById('activity-screen').style.display = 'none';
    document.getElementById('language-screen').style.display = 'none';
    document.getElementById('welcome-screen').style.display = 'flex';
    document.getElementById('btn-finish-early').style.display = 'none';

    clearTempMarkers();
    updateStats();
    renderStatements();

    document.querySelectorAll('.domain-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.domain-tab[data-domain="all"]').classList.add('active');
}
