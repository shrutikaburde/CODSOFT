/**
 * TechNova Calculator - Core Logic and UI Controller
 * Features:
 * - High precision calculations
 * - Advanced keyboard mapping
 * - LocalStorage calculation history
 * - Real-time date & time display
 * - Soft-scaling responsive typography
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const prevExpDisplay = document.getElementById('expression-history');
  const currentValDisplay = document.getElementById('current-value');
  const buttons = document.querySelectorAll('.keypad button');
  const timeDisplay = document.getElementById('time-display');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('clear-history');
  const noHistoryPlaceholder = document.getElementById('no-history');

  // Core Calculator State
  let expression = '';
  let lastResult = null;
  let isNewCalculation = false;

  // 1. Live Date & Time Display
  function updateTime() {
    const now = new Date();
    // Format: "Jun 22 • 10:45 AM"
    const options = { month: 'short', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);
    
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // key hours=12 for midnight/noon
    const timeStr = `${hours}:${minutes} ${ampm}`;

    timeDisplay.textContent = `${dateStr} • ${timeStr}`;
  }
  
  // Real-time tick
  updateTime();
  setInterval(updateTime, 1000);

  // 2. Calculation History Handling
  let historyData = JSON.parse(localStorage.getItem('technova_history')) || [];

  function updateHistoryUI() {
    historyList.innerHTML = '';
    
    if (historyData.length === 0) {
      noHistoryPlaceholder.style.display = 'flex';
      clearHistoryBtn.style.display = 'none';
      return;
    }

    noHistoryPlaceholder.style.display = 'none';
    clearHistoryBtn.style.display = 'flex';

    // Walk history in reverse to show newest first
    historyData.slice().reverse().forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'history-item';
      li.style.animationDelay = `${idx * 0.05}s`;
      
      // Structure the element
      li.innerHTML = `
        <div class="history-item-exp">${escapeHtml(item.exp)} =</div>
        <div class="history-item-res">${escapeHtml(item.result)}</div>
      `;
      
      // Select calculation back on click
      li.addEventListener('click', () => {
        expression = item.result;
        prevExpDisplay.textContent = `${item.exp} =`;
        currentValDisplay.textContent = formatDisplay(item.result);
        isNewCalculation = true;
        optimizeFontSize();
      });
      
      historyList.appendChild(li);
    });
  }

  function addHistoryItem(exp, result) {
    // Only accept unique active calculations
    if (historyData.length && historyData[historyData.length - 1].exp === exp) return;
    
    historyData.push({ exp, result });
    // Cap history limit to 50 items
    if (historyData.length > 50) {
      historyData.shift();
    }
    
    localStorage.setItem('technova_history', JSON.stringify(historyData));
    updateHistoryUI();
  }

  // Clear whole history
  clearHistoryBtn.addEventListener('click', () => {
    historyData = [];
    localStorage.removeItem('technova_history');
    updateHistoryUI();
  });

  // Safe string escaper for custom injections
  function escapeHtml(text) {
    return text.toString()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // 3. Calculator Operations logic
  function handleInput(value) {
    // If a calculation was of the equals state is active
    if (isNewCalculation) {
      if (isOperator(value) || value === '%') {
        // Continue operating on the result
        expression = currentValDisplay.textContent.replace(/,/g, '');
      } else {
        // Start a fresh expression
        expression = '';
      }
      isNewCalculation = false;
    }

    const lastChar = expression.slice(-1);

    switch (value) {
      case 'C':
        expression = '';
        prevExpDisplay.textContent = '';
        currentValDisplay.textContent = '0';
        lastResult = null;
        break;
      
      case '⌫':
      case 'Backspace':
        if (expression.length > 0) {
          expression = expression.slice(0, -1);
        }
        currentValDisplay.textContent = expression ? formatDisplay(expression) : '0';
        break;

      case '=':
      case 'Enter':
        calculate();
        break;

      case '%':
        handlePercentage();
        break;

      case '.':
        handleDecimal();
        break;

      case '+':
      case '-':
      case '×':
      case '*':
      case '÷':
      case '/':
        handleOperator(value);
        break;

      default:
        // Number input (0-9)
        if (/^[0-9]$/.test(value)) {
          if (expression === '0') {
            expression = value;
          } else {
            expression += value;
          }
          currentValDisplay.textContent = formatDisplay(expression);
        }
        break;
    }

    optimizeFontSize();
  }

  // Handle operation insertions
  function handleOperator(op) {
    // Normalize operators to visual display format
    let normalizedOp = op;
    if (op === '*') normalizedOp = '×';
    if (op === '/') normalizedOp = '÷';

    if (expression === '' && normalizedOp === '-') {
      // Allow entering a negative number at the start
      expression = '-';
      currentValDisplay.textContent = '-';
      return;
    }

    if (expression === '' || expression === '-') return;

    const lastChar = expression.slice(-1);
    
    // If last char is an operator, replace it
    if (isOperator(lastChar)) {
      expression = expression.slice(0, -1) + normalizedOp;
    } else {
      expression += normalizedOp;
    }
    
    currentValDisplay.textContent = formatDisplay(expression);
  }

  function handlePercentage() {
    if (!expression || expression === '-') return;
    
    const lastChar = expression.slice(-1);
    if (isOperator(lastChar)) return;

    // We can evaluate percentage immediately or convert to float division
    // To make it fully professional, we seek the last numeric string and append / 100
    // Try to find the last complete number
    const numbersAndOperators = expression.split(/([×÷+\-])/);
    const lastToken = numbersAndOperators[numbersAndOperators.length - 1];
    
    if (lastToken && !isNaN(lastToken)) {
      const percentageResult = parseFloat(lastToken) / 100;
      numbersAndOperators[numbersAndOperators.length - 1] = percentageResult.toString();
      expression = numbersAndOperators.join('');
      currentValDisplay.textContent = formatDisplay(expression);
    }
  }

  function handleDecimal() {
    if (isNewCalculation) {
      expression = '0';
      isNewCalculation = false;
    }

    if (!expression) {
      expression = '0.';
      currentValDisplay.textContent = '0.';
      return;
    }

    const lastChar = expression.slice(-1);
    if (isOperator(lastChar)) {
      expression += '0.';
      currentValDisplay.textContent = formatDisplay(expression);
      return;
    }

    // Split expression by operators to get the active current token
    const tokens = expression.split(/[×÷+\-]/);
    const currentToken = tokens[tokens.length - 1];

    if (!currentToken.includes('.')) {
      expression += '.';
      currentValDisplay.textContent = formatDisplay(expression);
    }
  }

  function isOperator(char) {
    return ['+', '-', '×', '÷'].includes(char);
  }

  // Clean mathematical execution
  function calculate() {
    if (!expression || expression === '-') return;

    let evalString = expression;
    const lastChar = evalString.slice(-1);
    
    // Trim any trailing operator if user pressed equals
    if (isOperator(lastChar)) {
      evalString = evalString.slice(0, -1);
    }

    // Standard presentation string to show in History Panel
    const presentationExpression = evalString;

    // Convert display operators to JavaScript math operators
    evalString = evalString.replace(/×/g, '*').replace(/÷/g, '/');

    try {
      // Validate secure input expression mapping
      if (!/^[0-9+\-*/.() ]+$/.test(evalString)) {
        throw new Error('Invalid Formula');
      }

      // Safe evaluation using standard Function syntax (isolated)
      const execution = new Function(`return (${evalString})`);
      let result = execution();

      if (result === Infinity || result === -Infinity) {
        throw new Error('Division by Zero');
      }

      if (isNaN(result)) {
        throw new Error('Arithmetic Error');
      }

      // Format result to make sure it is tidy and not overflowing
      // If there are many decimals, limit to 8 decimal places
      if (typeof result === 'number' && !Number.isInteger(result)) {
        result = parseFloat(result.toFixed(8));
      }

      // Display the calculated output
      prevExpDisplay.textContent = `${presentationExpression} =`;
      currentValDisplay.textContent = formatResult(result);
      
      // Save item into History log
      addHistoryItem(presentationExpression, result.toString());

      expression = result.toString();
      isNewCalculation = true;

    } catch (err) {
      prevExpDisplay.textContent = expression;
      if (err.message === 'Division by Zero') {
        currentValDisplay.textContent = 'Error: ÷ 0';
      } else {
        currentValDisplay.textContent = 'Error';
      }
      expression = '';
      isNewCalculation = true;
    }
  }

  // 4. Input Formatting utilities for polished visual outputs
  function formatDisplay(exp) {
    // Adds comma grouping style dynamically to full numbers while entering
    return exp.split(/([×÷+\-])/).map(segment => {
      if (['+', '-', '×', '÷'].includes(segment)) {
        return ` ${segment} `;
      }
      
      // Format number
      const parts = segment.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    }).join('');
  }

  function formatResult(num) {
    const parts = num.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  // Prevents long expressions or output numbers from breaking layouts
  // dynamically shrinks user text sizes
  function optimizeFontSize() {
    const textLength = currentValDisplay.textContent.length;
    if (textLength > 16) {
      currentValDisplay.style.fontSize = '1.4rem';
    } else if (textLength > 11) {
      currentValDisplay.style.fontSize = '1.8rem';
    } else {
      currentValDisplay.style.fontSize = '2.3rem';
    }
  }

  // 5. Button click trigger setups
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-val');
      handleInput(value);
    });
  });

  // 6. Keyboard Listener Setup
  const keyMap = {
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
    '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
    '+': '+', '-': '-', '*': '×', '/': '÷', '.': '.',
    '%': '%', 'Enter': '=', '=': '=', 'Backspace': '⌫',
    'Escape': 'C', 'c': 'C', 'C': 'C'
  };

  document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (keyMap[key] !== undefined) {
      e.preventDefault();
      const calcValue = keyMap[key];
      
      // Locate corresponding button for interactive keyboard active feedback animation
      let matchedBtn = null;
      buttons.forEach(btn => {
        if (btn.getAttribute('data-val') === calcValue) {
          matchedBtn = btn;
        }
      });

      if (matchedBtn) {
        matchedBtn.classList.add('btn-keypress');
        setTimeout(() => {
          matchedBtn.classList.remove('btn-keypress');
        }, 120);
      }

      handleInput(calcValue);
    }
  });

  // Initial Draw
  updateHistoryUI();
});
