/**
 * Advanced Calculator - JavaScript Logic
 * Handles UI, user interactions, and API communication
 */

class AdvancedCalculator {
    constructor() {
        // DOM Elements
        this.displayElement = document.getElementById('display');
        this.expressionElement = document.getElementById('expression');
        this.modeButtons = document.querySelectorAll('.mode-btn');
        this.historyPanel = document.getElementById('history-panel');
        this.historyList = document.getElementById('history-list');
        this.memoryValue = document.getElementById('memory-value');
        this.precisionInput = document.getElementById('precision-input');
        this.angleButtons = document.querySelectorAll('.angle-btn');

        // Calculator State
        this.currentDisplay = '0';
        this.previousOperand = null;
        this.operator = null;
        this.justCalculated = false;
        this.isScientificMode = false;
        this.expression = '';
        this.lastAnswer = 0;
        this.angleMode = 'degree';
        this.memory = 0;

        // Initialize
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDisplay();
        this.loadHistory();
        this.updateMemoryDisplay();
    }

    setupEventListeners() {
        // Number buttons
        document.querySelectorAll('[data-number]').forEach(btn => {
            btn.addEventListener('click', () => this.handleNumber(btn.getAttribute('data-number')));
        });

        // Operator buttons
        document.querySelectorAll('[data-operator]').forEach(btn => {
            btn.addEventListener('click', () => this.handleOperator(btn.getAttribute('data-operator')));
        });

        // Function buttons
        document.querySelectorAll('[data-function]').forEach(btn => {
            btn.addEventListener('click', () => this.handleFunction(btn.getAttribute('data-function')));
        });

        // Unary operations
        document.querySelectorAll('[data-unary]').forEach(btn => {
            btn.addEventListener('click', () => this.handleUnary(btn.getAttribute('data-unary')));
        });

        // Constants
        document.querySelectorAll('[data-constant]').forEach(btn => {
            btn.addEventListener('click', () => this.insertConstant(btn.getAttribute('data-constant')));
        });

        // Equals button
        document.getElementById('btn-equals')?.addEventListener('click', () => this.calculateResult());

        // Mode toggle
        this.modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.toggleMode(e.target));
        });

        // Angle mode toggle
        this.angleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.setAngleMode(e.target));
        });

        // Precision control
        this.precisionInput?.addEventListener('change', (e) => this.setPrecision(e.target.value));

        // Memory buttons
        document.getElementById('btn-mc')?.addEventListener('click', () => this.memoryClear());
        document.getElementById('btn-mr')?.addEventListener('click', () => this.memoryRecall());
        document.getElementById('btn-mplus')?.addEventListener('click', () => this.memoryAdd());
        document.getElementById('btn-mminus')?.addEventListener('click', () => this.memorySubtract());

        // History buttons
        document.getElementById('btn-history-clear')?.addEventListener('click', () => this.clearHistory());
        document.getElementById('btn-history-toggle')?.addEventListener('click', () => this.toggleHistoryPanel());

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // History item click
        this.setupHistoryClickListeners();
    }

    handleNumber(num) {
        if (this.justCalculated) {
            this.currentDisplay = num;
            this.justCalculated = false;
        } else {
            this.currentDisplay = this.currentDisplay === '0' ? num : this.currentDisplay + num;
        }
        this.expression += num;
        this.updateDisplay();
    }

    handleDot() {
        if (!this.currentDisplay.includes('.')) {
            this.currentDisplay += '.';
            this.expression += '.';
            this.updateDisplay();
        }
    }

    handleOperator(op) {
        if (this.operator && !this.justCalculated) {
            this.calculateResult();
        }
        this.previousOperand = this.currentDisplay;
        this.operator = op;
        this.currentDisplay = '0';
        this.expression += ` ${op} `;
        this.updateDisplay();
        this.justCalculated = false;
    }

    calculateResult() {
        if (this.previousOperand === null || this.operator === null) return;

        const a = parseFloat(this.previousOperand);
        const b = parseFloat(this.currentDisplay);

        const payload = {
            a: a,
            b: b,
            operator: this.operator
        };

        fetch('/api/simple-calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                if (data.is_error) {
                    this.currentDisplay = data.result;
                    this.displayElement.classList.add('error');
                } else {
                    this.currentDisplay = String(data.result);
                    this.displayElement.classList.remove('error');
                    this.lastAnswer = data.result;
                }
                this.previousOperand = null;
                this.operator = null;
                this.justCalculated = true;
                this.updateDisplay();
            }
        })
        .catch(err => this.showError('Calculation failed'));
    }

    handleUnary(operation) {
        const value = parseFloat(this.currentDisplay);

        const payload = {
            value: value,
            operation: operation
        };

        fetch('/api/unary-operation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                if (data.is_error) {
                    this.currentDisplay = data.result;
                    this.displayElement.classList.add('error');
                } else {
                    this.currentDisplay = String(data.result);
                    this.displayElement.classList.remove('error');
                    this.lastAnswer = data.result;
                }
                this.justCalculated = true;
                this.updateDisplay();
            }
        })
        .catch(err => this.showError('Operation failed'));
    }

    handleFunction(func) {
        switch(func) {
            case 'clear':
                this.clearAll();
                break;
            case 'ce':
                this.clearEntry();
                break;
            case 'backspace':
                this.backspace();
                break;
            case 'negate':
                this.negate();
                break;
            case 'percent':
                this.handlePercent();
                break;
            case 'dot':
                this.handleDot();
                break;
            case 'bracket-open':
                this.addBracket('(');
                break;
            case 'bracket-close':
                this.addBracket(')');
                break;
            case 'ans':
                this.insertAnswer();
                break;
            case 'power':
                this.handleOperator('^');
                break;
        }
    }

    clearAll() {
        this.currentDisplay = '0';
        this.previousOperand = null;
        this.operator = null;
        this.expression = '';
        this.justCalculated = false;
        this.updateDisplay();
    }

    clearEntry() {
        this.currentDisplay = '0';
        this.updateDisplay();
    }

    backspace() {
        if (this.justCalculated) {
            this.clearEntry();
            return;
        }
        if (this.currentDisplay.length > 1) {
            this.currentDisplay = this.currentDisplay.slice(0, -1);
            this.expression = this.expression.slice(0, -1);
        } else {
            this.currentDisplay = '0';
        }
        this.updateDisplay();
    }

    negate() {
        if (this.currentDisplay === '0') return;
        this.currentDisplay = this.currentDisplay.startsWith('-') 
            ? this.currentDisplay.slice(1) 
            : '-' + this.currentDisplay;
        this.updateDisplay();
    }

    handlePercent() {
        const value = parseFloat(this.currentDisplay);
        const payload = {
            value: value,
            operation: 'percent'
        };

        fetch('/api/unary-operation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                this.currentDisplay = String(data.result);
                this.justCalculated = true;
                this.updateDisplay();
            }
        })
        .catch(err => this.showError('Percent calculation failed'));
    }

    addBracket(bracket) {
        this.currentDisplay += bracket;
        this.expression += bracket;
        this.updateDisplay();
    }

    insertAnswer() {
        this.currentDisplay = String(this.lastAnswer);
        this.expression = String(this.lastAnswer);
        this.updateDisplay();
    }

    insertConstant(constant) {
        if (constant === 'pi') {
            this.currentDisplay = 'π';
            this.expression += 'π';
        } else if (constant === 'e') {
            this.currentDisplay = 'e';
            this.expression += 'e';
        }
        this.updateDisplay();
    }

    evaluateExpression(expr) {
        const payload = { expression: expr };

        fetch('/api/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                if (data.is_error) {
                    this.currentDisplay = data.result;
                    this.displayElement.classList.add('error');
                } else {
                    this.currentDisplay = String(data.result);
                    this.displayElement.classList.remove('error');
                    this.lastAnswer = data.result;
                }
                this.justCalculated = true;
                this.updateDisplay();
                this.loadHistory();
            }
        })
        .catch(err => this.showError('Expression evaluation failed'));
    }

    updateDisplay() {
        this.displayElement.textContent = this.currentDisplay;
        this.expressionElement.textContent = this.expression || '0';
    }

    toggleMode(button) {
        this.modeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        this.isScientificMode = button.getAttribute('data-mode') === 'scientific';

        const scientificButtons = document.getElementById('scientific-buttons');
        const angleToggle = document.getElementById('angle-toggle');
        
        if (scientificButtons) {
            scientificButtons.style.display = this.isScientificMode ? 'grid' : 'none';
        }
        if (angleToggle) {
            angleToggle.style.display = this.isScientificMode ? 'flex' : 'none';
        }
    }

    setAngleMode(button) {
        this.angleButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        this.angleMode = button.getAttribute('data-angle');

        const payload = { mode: this.angleMode };
        fetch('/api/set-angle-mode', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .catch(err => console.error('Angle mode setting failed:', err));
    }

    setPrecision(value) {
        const payload = { precision: parseInt(value) };
        fetch('/api/set-precision', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .catch(err => console.error('Precision setting failed:', err));
    }

    memoryClear() {
        fetch('/api/memory/clear', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(res => res.json())
        .then(data => this.updateMemoryDisplay())
        .catch(err => console.error('Memory clear failed:', err));
    }

    memoryRecall() {
        fetch('/api/memory', { method: 'GET' })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                this.currentDisplay = String(data.memory);
                this.justCalculated = true;
                this.updateDisplay();
            }
        })
        .catch(err => console.error('Memory recall failed:', err));
    }

    memoryAdd() {
        const payload = { value: parseFloat(this.currentDisplay) };
        fetch('/api/memory/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => this.updateMemoryDisplay())
        .catch(err => console.error('Memory add failed:', err));
    }

    memorySubtract() {
        const payload = { value: parseFloat(this.currentDisplay) };
        fetch('/api/memory/subtract', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => this.updateMemoryDisplay())
        .catch(err => console.error('Memory subtract failed:', err));
    }

    updateMemoryDisplay() {
        fetch('/api/memory', { method: 'GET' })
        .then(res => res.json())
        .then(data => {
            if (data.success && this.memoryValue) {
                this.memoryValue.textContent = data.memory !== 0 ? data.memory : 'M = 0';
            }
        })
        .catch(err => console.error('Memory display update failed:', err));
    }

    loadHistory() {
        fetch('/api/history', { method: 'GET' })
        .then(res => res.json())
        .then(data => {
            if (data.success && this.historyList) {
                this.historyList.innerHTML = '';
                data.history.reverse().forEach(item => {
                    const historyItem = document.createElement('div');
                    historyItem.className = 'history-item';
                    historyItem.textContent = item;
                    historyItem.addEventListener('click', () => this.insertHistoryItem(item));
                    this.historyList.appendChild(historyItem);
                });
            }
        })
        .catch(err => console.error('History load failed:', err));
    }

    clearHistory() {
        fetch('/api/history', { method: 'DELETE' })
        .then(res => res.json())
        .then(data => this.loadHistory())
        .catch(err => console.error('History clear failed:', err));
    }

    insertHistoryItem(item) {
        // Extract the result from the history item
        const result = item.split(' = ').pop();
        this.currentDisplay = result;
        this.expression = result;
        this.justCalculated = true;
        this.updateDisplay();
    }

    setupHistoryClickListeners() {
        // Dynamic listener setup happens in loadHistory
    }

    toggleHistoryPanel() {
        this.historyPanel.classList.toggle('visible');
    }

    handleKeyboard(event) {
        const key = event.key;

        if (key >= '0' && key <= '9') {
            this.handleNumber(key);
        } else if (key === '.') {
            event.preventDefault();
            this.handleDot();
        } else if (key === '+' || key === '-' || key === '*' || key === '/') {
            event.preventDefault();
            this.handleOperator(key);
        } else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            if (this.operator) {
                this.calculateResult();
            } else if (this.expression) {
                this.evaluateExpression(this.expression);
            }
        } else if (key === 'Backspace') {
            event.preventDefault();
            this.backspace();
        } else if (key === 'Escape') {
            event.preventDefault();
            this.clearAll();
        } else if (key === '(' || key === ')') {
            event.preventDefault();
            this.addBracket(key);
        } else if (key === '%') {
            event.preventDefault();
            this.handlePercent();
        }
    }

    showError(message) {
        this.currentDisplay = message;
        this.displayElement.classList.add('error');
        this.updateDisplay();
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.calculator = new AdvancedCalculator();
});
