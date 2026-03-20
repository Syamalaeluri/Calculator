document.addEventListener('DOMContentLoaded', () => {
    // Basic Elements
    const displayMain = document.getElementById('display-main');
    const displayHistory = document.getElementById('display-history');
    const form = document.getElementById('calc-form');
    const hiddenNum1 = document.getElementById('hidden-num1');
    const hiddenOp = document.getElementById('hidden-op');
    const hiddenNum2 = document.getElementById('hidden-num2');
    
    let currentInput = '';
    let previousInput = '';
    let operator = '';
    
    const initialMainText = displayMain.innerText.trim();
    if (initialMainText !== '0' && initialMainText !== '') {
        currentInput = initialMainText;
    }

    // Audio Context Handler
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let isSoundOn = true;
    
    const playSound = () => {
        if (!isSoundOn) return;
        try {
            if (audioCtx.state === 'suspended') audioCtx.resume();
            
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, audioCtx.currentTime); 
            oscillator.frequency.exponentialRampToValueAtTime(700, audioCtx.currentTime + 0.05); 
            
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.01); 
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1); 
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.1);
        } catch(e) {}
    };

    // History Panel Logic (Mobile Slide)
    const historyToggle = document.getElementById('history-toggle');
    const historyCloseBtn = document.getElementById('history-close-btn');
    const historyPanel = document.getElementById('history-panel-desktop');
    let touchStartX = 0;
    
    if (historyToggle) {
        historyToggle.addEventListener('click', () => {
            playSound();
            historyPanel.classList.add('open');
        });
    }
    
    if (historyCloseBtn) {
        historyCloseBtn.addEventListener('click', () => {
            playSound();
            historyPanel.classList.remove('open');
        });
    }

    if (historyPanel) {
        historyPanel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, {passive: true});

        historyPanel.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            if (touchEndX - touchStartX > 50) { // Slide right to close
                historyPanel.classList.remove('open');
            }
        }, {passive: true});
    }

    // ==========================================
    // MODULE: SETTINGS PANEL LOGIC
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const settingsPanel = document.getElementById('settings-panel');
    const settingsOverlay = document.getElementById('settings-overlay');
    const settingsCloseBtn = document.getElementById('settings-close-btn');

    const toggleSettingsBtn = (e) => {
        if (e) e.preventDefault();
        playSound();
        const isOpen = settingsPanel.classList.contains('open');
        if (isOpen) {
            settingsPanel.classList.remove('open');
            settingsOverlay.classList.remove('open');
        } else {
            settingsPanel.classList.add('open');
            settingsOverlay.classList.add('open');
        }
    };

    menuToggle.addEventListener('click', toggleSettingsBtn);
    settingsCloseBtn.addEventListener('click', toggleSettingsBtn);
    settingsOverlay.addEventListener('click', toggleSettingsBtn);

    // Settings Functionality: Dark Mode
    const settingDarkModeBtn = document.getElementById('setting-dark-mode');
    settingDarkModeBtn.addEventListener('change', (e) => {
        playSound();
        if (e.target.checked) {
            document.body.setAttribute('data-theme', 'dark');
        } else {
            document.body.setAttribute('data-theme', 'light');
        }
    });

    // Settings Functionality: Sound Effects
    const settingSoundBtn = document.getElementById('setting-sound');
    settingSoundBtn.addEventListener('change', (e) => {
        isSoundOn = e.target.checked;
        if(isSoundOn) playSound(); // play sound once immediately confirming it's on
    });

    // Settings Functionality: Show History
    const settingHistoryBtn = document.getElementById('setting-history');
    settingHistoryBtn.addEventListener('change', (e) => {
        playSound();
        if (e.target.checked) {
            historyPanel.classList.remove('hidden');
            if (historyToggle) historyToggle.style.display = window.innerWidth <= 850 ? 'flex' : 'none';
        } else {
            historyPanel.classList.add('hidden');
            if (historyToggle) historyToggle.style.display = 'none';
            // Also close it if it's currently sliding open on mobile
            historyPanel.classList.remove('open');
        }
    });

    // Handle history toggle visibility gracefully on resize if it's disabled
    window.addEventListener('resize', () => {
        if (!settingHistoryBtn.checked && historyToggle) {
            historyToggle.style.display = 'none';
        } else if (historyToggle) {
            historyToggle.style.display = window.innerWidth <= 850 ? 'flex' : 'none';
        }
    });

    // Settings Functionality: Reset Calculator
    const resetCalcBtn = document.getElementById('reset-calc-btn');
    resetCalcBtn.addEventListener('click', () => {
        playSound();
        currentInput = '';
        previousInput = '';
        operator = '';
        displayHistory.innerText = '';
        displayMain.innerText = '0';
        
        const errorDiv = document.querySelector('.display-error');
        if (errorDiv) errorDiv.style.display = 'none';
        
        // Form states
        hiddenNum1.value = '';
        hiddenOp.value = '';
        hiddenNum2.value = '';

        // Close settings drawer gracefully after action
        setTimeout(() => {
            settingsPanel.classList.remove('open');
            settingsOverlay.classList.remove('open');
        }, 200);
    });

    // ==========================================
    // MODULE: CORE CALCULATOR
    // ==========================================
    document.querySelectorAll('.key.number').forEach(btn => {
        btn.addEventListener('click', (e) => {
            playSound();
            const num = e.target.getAttribute('data-num') || e.target.innerText;
            if (num === '.' && currentInput.includes('.')) return;
            
            if (operator === '' && previousInput === '') {
                if (currentInput === initialMainText && initialMainText !== '') {
                    currentInput = '';
                    displayHistory.innerText = '';
                }
            }

            if (currentInput.replace('.', '').length >= 15) return; // Prevent excessive number lengths

            if (currentInput === '0' && num !== '.') {
                currentInput = num;
            } else {
                currentInput += num;
            }
            updateDisplay();
        });
    });

    document.querySelectorAll('.key.operator').forEach(btn => {
        btn.addEventListener('click', (e) => {
            playSound();
            const opElement = e.target.closest('.key');
            const op = opElement.getAttribute('data-op');
            
            // Allow chaining off existing results cleanly
            if (currentInput === '' && initialMainText !== '0' && previousInput === '') {
                currentInput = initialMainText;
            }
            
            if (currentInput === '' && previousInput === '') return;
            
            if (previousInput !== '' && currentInput === '') {
                operator = op;
                updateDisplay();
                return;
            }

            if (previousInput !== '' && currentInput !== '') {
                hiddenNum1.value = previousInput;
                hiddenOp.value = operator;
                hiddenNum2.value = currentInput;
                
                setTimeout(() => form.submit(), 150);
                return;
            }
            
            operator = op;
            previousInput = currentInput;
            currentInput = '';
            
            updateDisplay();
        });
    });

    document.querySelectorAll('.key.action').forEach(btn => {
        btn.addEventListener('click', (e) => {
            playSound();
            const actionElement = e.target.closest('.key');
            const action = actionElement.getAttribute('data-action');
            
            if (action === 'clear') {
                currentInput = '';
                previousInput = '';
                operator = '';
                displayHistory.innerText = '';
                displayMain.innerText = '0';
                
                const errorDiv = document.querySelector('.display-error');
                if (errorDiv) errorDiv.style.display = 'none';

            } else if (action === 'backspace') {
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    if (currentInput === '') currentInput = '0';
                }
                updateDisplay();
            }
        });
    });

    document.querySelectorAll('.key.equals').forEach(btn => {
        btn.addEventListener('click', () => {
            playSound();
            if (currentInput === '' || previousInput === '' || operator === '') return;
            
            hiddenNum1.value = previousInput;
            hiddenOp.value = operator;
            hiddenNum2.value = currentInput;
            
            setTimeout(() => {
                form.submit();
            }, 100);
        });
    });

    function updateDisplay() {
        let len = currentInput.length || 1;
        if (len > 10) {
            displayMain.style.fontSize = '3rem';
        } else if (len > 7) {
            displayMain.style.fontSize = '3.5rem';
        } else {
            displayMain.style.fontSize = '4.5rem';
        }

        displayMain.innerText = currentInput || '0';
        
        if (operator !== '') {
            let symbol = operator;
            if (operator === '*') symbol = '×';
            if (operator === '/') symbol = '÷';
            displayHistory.innerText = `${previousInput} ${symbol}`;
        }
    }
});
