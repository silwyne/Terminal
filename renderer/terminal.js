const { exec } = require('child_process');

const terminal = document.getElementById('terminal');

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
    promptLine.innerHTML = '<span class="prompt">$ </span><input type="text" class="command-input" autofocus aria-label="Command input">';
    terminal.appendChild(promptLine);

    const newInput = promptLine.querySelector('.command-input');
    newInput.focus();
    scrollToBottom();

    newInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            const cmd = newInput.value.trim();
            if (cmd) {
                newInput.disabled = true;
                executeCommand(cmd);
            } else {
                addNewPrompt();
            }
        }
    });
}

function setupInitialInput(inputElement) {
    if (!inputElement) {
        console.error('setupInitialInput: inputElement is null!');
        return;
    }
    inputElement.addEventListener('keydown', e => {
        console.log('Key pressed:', e.key);
        if (e.key === 'Enter') {
            const cmd = inputElement.value.trim();
            console.log('Command entered:', cmd);
            if (inputElement.parentElement) {
                inputElement.parentElement.remove();
                console.log('Initial input removed');
            }
            if (cmd) {
                addOutput(`Received command: ${cmd}`);
                addNewPrompt();
                // Uncomment below when ready
                executeCommand(cmd);
            } else {
                addNewPrompt();
            }
        }
    });
}


function setupTerminalFocus() {
    terminal.addEventListener('click', () => {
        const activeInput = terminal.querySelector('.command-input:not(:disabled)');
        if (activeInput) activeInput.focus();
    });
}

module.exports = { addOutput, executeCommand, addNewPrompt, setupInitialInput, setupTerminalFocus };
