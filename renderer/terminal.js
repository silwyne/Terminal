const { exec } = require('child_process');

const terminal = document.getElementById('terminal');
let currentInput = null;

function addOutput(text) {
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = text;
    terminal.appendChild(line);
    scrollToBottom();
}

function scrollToBottom() {
    terminal.scrollTop = terminal.scrollHeight;
}

function executeCommand(cmd) {
    if (!cmd.trim()) {
        addNewPrompt();
        return;
    }

    addOutput(`$ ${cmd}`);

    exec(cmd, (error, stdout, stderr) => {
        if (error) addOutput(`Error: ${error.message}`);
        if (stderr) addOutput(stderr.trim());
        if (stdout) addOutput(stdout.trim());
        addNewPrompt();
    });
}

function addNewPrompt() {
    const promptLine = document.createElement('div');
    promptLine.className = 'input-line';
    promptLine.innerHTML = '<span class="prompt">$ </span><input type="text" class="command-input" autofocus>';
    terminal.appendChild(promptLine);

    const newInput = promptLine.querySelector('.command-input');
    currentInput = newInput;
    newInput.focus();
    scrollToBottom();

    newInput.addEventListener('keydown', handleInputKeydown);
}

function handleInputKeydown(e) {
    if (e.key === 'Enter') {
        const cmd = e.target.value.trim();
        e.target.disabled = true;
        
        if (cmd) {
            executeCommand(cmd);
        } else {
            addNewPrompt();
        }
    }
}

function initializeTerminal() {
    // Clear any existing content
    terminal.innerHTML = '';
    
    // Add initial prompt
    const initialPrompt = document.createElement('div');
    initialPrompt.className = 'input-line';
    initialPrompt.innerHTML = '<span class="prompt">$ </span><input type="text" id="command-input" autofocus>';
    terminal.appendChild(initialPrompt);
    
    const initialInput = document.getElementById('command-input');
    currentInput = initialInput;
    
    initialInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const cmd = e.target.value.trim();
            e.target.disabled = true;
            
            if (cmd) {
                executeCommand(cmd);
            } else {
                addNewPrompt();
            }
        }
    });
    
    // Setup click-to-focus
    setupTerminalFocus();
}

function setupTerminalFocus() {
    terminal.addEventListener('click', () => {
        if (currentInput && !currentInput.disabled) {
            currentInput.focus();
        }
    });
}

// Initialize terminal when the script loads
document.addEventListener('DOMContentLoaded', function() {
    initializeTerminal();
});

module.exports = { 
    addOutput, 
    executeCommand, 
    addNewPrompt, 
    initializeTerminal, 
    setupTerminalFocus 
};