const { exec } = require('child_process');

document.addEventListener('DOMContentLoaded', function() {
    const terminal = document.getElementById('terminal');
    const commandInput = document.getElementById('command-input');
    const inputContainer = document.getElementById('input-container');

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
            createNewInput();
            return;
        }

        // Show the command that was executed
        addOutput(`$ ${cmd}`);

        // Execute the command
        exec(cmd, (error, stdout, stderr) => {
            if (error) {
                addOutput(`Error: ${error.message}`);
            }
            if (stderr) {
                addOutput(stderr);
            }
            if (stdout) {
                addOutput(stdout);
            }
            createNewInput();
        });
    }

    function createNewInput() {
        // Create a new input line
        const newInputLine = document.createElement('div');
        newInputLine.className = 'input-line';
        newInputLine.innerHTML = '<span class="prompt">$ </span><input type="text" class="command-input" autofocus>';
        
        // Add it to the terminal
        terminal.appendChild(newInputLine);
        
        // Get the new input element
        const newInput = newInputLine.querySelector('.command-input');
        
        // Focus on the new input
        newInput.focus();
        
        // Add event listener to the new input
        newInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const command = e.target.value.trim();
                e.target.disabled = true; // Disable input while command is executing
                
                if (command) {
                    executeCommand(command);
                } else {
                    createNewInput();
                }
            }
        });
        
        scrollToBottom();
    }

    // Initial setup for the first input
    commandInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = e.target.value.trim();
            e.target.disabled = true;
            
            if (command) {
                executeCommand(command);
            } else {
                createNewInput();
            }
        }
    });

    // Add click-to-focus functionality
    terminal.addEventListener('click', function() {
        const activeInput = terminal.querySelector('.command-input:not(:disabled)');
        if (activeInput) {
            activeInput.focus();
        }
    });

    // Add welcome message
    addOutput('Terminal initialized. Type a command and press Enter.');
    addOutput('');

    console.log('Terminal setup complete - ready for commands!');
});