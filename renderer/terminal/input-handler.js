class InputHandler {
    constructor() {
        this.currentInput = null;
        this.terminal = document.getElementById('terminal');
        this.autoCompleteIndex = -1;
        this.autoCompleteOptions = [];
        this.currentInputValue = '';
    }

    initialize() {
        const commandInput = document.getElementById('command-input');
        this.setupInputEvents(commandInput);
        this.setupTerminalFocus();
        this.setupContextMenu();
        this.showWelcomeMessage();
        this.currentInput = commandInput;
    }

    setupInputEvents(inputElement) {
        inputElement.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'Enter':
                    this.handleEnter(e);
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.handleArrowUp(e);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.handleArrowDown(e);
                    break;
                case 'Tab':
                    e.preventDefault();
                    this.handleTab(e);
                    break;
                case 'Escape':
                    this.handleEscape(e);
                    break;
                case 'c':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        this.handleCtrlC(e);
                    }
                    break;
                case 'l':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        this.handleCtrlL(e);
                    }
                    break;
            }
        });

        // Input event for auto-complete
        inputElement.addEventListener('input', (e) => {
            this.currentInputValue = e.target.value;
            this.autoCompleteIndex = -1;
            this.autoCompleteOptions = [];
        });

        // Focus management
        inputElement.addEventListener('focus', () => {
            this.currentInput = inputElement;
        });

        // Paste event handling
        inputElement.addEventListener('paste', (e) => {
            setTimeout(() => {
                this.currentInputValue = e.target.value;
            }, 0);
        });
    }

    handleEnter(e) {
        const command = e.target.value.trim();
        e.target.disabled = true;

        if (commandExecutor.isBusy()) {
            terminalCore.addOutput('Command already executing. Please wait...');
            e.target.disabled = false;
            return;
        }

        if (command) {
            // Add empty line before command for better readability
            if (terminalCore.terminal.children.length > 0) {
                terminalCore.addOutput('');
            }
            
            commandExecutor.executeCommand(command).then(() => {
                this.createNewInput();
            }).catch((error) => {
                terminalCore.addOutput(`Execution error: ${error.message}`);
                this.createNewInput();
            });
        } else {
            // If empty command, just create new prompt
            this.createNewInput();
        }
    }

    handleArrowUp(e) {
        if (this.autoCompleteOptions.length > 0) {
            // Navigate auto-complete options
            this.navigateAutoComplete(-1, e.target);
        } else {
            // Navigate command history
            const previousCommand = terminalCore.getPreviousCommand();
            e.target.value = previousCommand;
            this.moveCursorToEnd(e.target);
        }
    }

    handleArrowDown(e) {
        if (this.autoCompleteOptions.length > 0) {
            // Navigate auto-complete options
            this.navigateAutoComplete(1, e.target);
        } else {
            // Navigate command history
            const nextCommand = terminalCore.getNextCommand();
            e.target.value = nextCommand;
            this.moveCursorToEnd(e.target);
        }
    }

    handleTab(e) {
        const input = e.target;
        const text = input.value;
        const cursorPos = input.selectionStart;
        
        // Get current word being typed
        const textBeforeCursor = text.substring(0, cursorPos);
        const words = textBeforeCursor.split(' ');
        const currentWord = words[words.length - 1];
        
        if (this.autoCompleteOptions.length === 0) {
            // Generate auto-complete options based on common commands and current context
            this.generateAutoCompleteOptions(currentWord);
        }
        
        if (this.autoCompleteOptions.length > 0) {
            this.navigateAutoComplete(1, input);
        } else {
            // Default tab behavior - insert spaces
            this.insertAtCursor(input, '    ');
        }
    }

    handleEscape(e) {
        // Clear auto-complete or current input
        this.autoCompleteIndex = -1;
        this.autoCompleteOptions = [];
        e.target.value = this.currentInputValue;
        this.moveCursorToEnd(e.target);
    }

    handleCtrlC(e) {
        if (e.target.value) {
            // Clear current line
            e.target.value = '';
            this.currentInputValue = '';
            terminalCore.addOutput('^C');
            this.createNewInput();
        } else {
            // Double Ctrl+C - exit behavior
            terminalCore.addOutput('Use "exit" to close the terminal');
        }
    }

    handleCtrlL(e) {
        // Clear terminal screen (keep last few lines for context)
        const lines = terminalCore.terminal.querySelectorAll('.line');
        const inputLines = terminalCore.terminal.querySelectorAll('.input-line');
        
        // Keep last 10 lines of output
        if (lines.length > 10) {
            for (let i = 0; i < lines.length - 10; i++) {
                lines[i].remove();
            }
        }
        
        // Keep only the current input line
        inputLines.forEach((line, index) => {
            if (index < inputLines.length - 1) {
                line.remove();
            }
        });
        
        terminalCore.scrollToBottom();
    }

    generateAutoCompleteOptions(currentWord) {
        const commonCommands = [
            'ls', 'dir', 'cd', 'pwd', 'mkdir', 'rmdir', 'touch', 'rm',
            'cp', 'mv', 'cat', 'echo', 'grep', 'find', 'ps', 'kill',
            'git', 'npm', 'node', 'python', 'python3', 'docker', 'kubectl',
            'ssh', 'scp', 'curl', 'wget', 'tar', 'zip', 'unzip'
        ];

        const commonPaths = [
            '/', './', '../', '~/', '/home/', '/etc/', '/var/', '/usr/'
        ];

        this.autoCompleteOptions = [
            ...commonCommands.filter(cmd => cmd.startsWith(currentWord)),
            ...commonPaths.filter(path => path.startsWith(currentWord))
        ].slice(0, 10); // Limit to 10 options
    }

    navigateAutoComplete(direction, inputElement) {
        if (this.autoCompleteOptions.length === 0) return;

        this.autoCompleteIndex += direction;
        
        if (this.autoCompleteIndex >= this.autoCompleteOptions.length) {
            this.autoCompleteIndex = 0;
        } else if (this.autoCompleteIndex < 0) {
            this.autoCompleteIndex = this.autoCompleteOptions.length - 1;
        }

        const selectedOption = this.autoCompleteOptions[this.autoCompleteIndex];
        
        // Replace the current word with the auto-complete option
        const text = inputElement.value;
        const cursorPos = inputElement.selectionStart;
        const textBeforeCursor = text.substring(0, cursorPos);
        const words = textBeforeCursor.split(' ');
        words[words.length - 1] = selectedOption;
        
        inputElement.value = words.join(' ') + text.substring(cursorPos);
        this.currentInputValue = inputElement.value;
        
        // Position cursor after the auto-completed word
        const newCursorPos = textBeforeCursor.length - words[words.length - 1].length + selectedOption.length;
        inputElement.setSelectionRange(newCursorPos, newCursorPos);
        
        // Show auto-complete hint
        this.showAutoCompleteHint();
    }

    showAutoCompleteHint() {
        if (this.autoCompleteOptions.length > 1) {
            // You could implement a dropdown hint here
            console.log('Auto-complete options:', this.autoCompleteOptions);
        }
    }

    insertAtCursor(input, text) {
        const start = input.selectionStart;
        const end = input.selectionEnd;
        
        input.value = input.value.substring(0, start) + text + input.value.substring(end);
        input.setSelectionRange(start + text.length, start + text.length);
        this.currentInputValue = input.value;
    }

    moveCursorToEnd(inputElement) {
        setTimeout(() => {
            inputElement.setSelectionRange(inputElement.value.length, inputElement.value.length);
        }, 0);
    }

    createNewInput() {
        const newInputLine = document.createElement('div');
        newInputLine.className = 'input-line';
        newInputLine.innerHTML = '<span class="prompt">$ </span><input type="text" class="command-input" autofocus>';
        
        terminalCore.terminal.appendChild(newInputLine);
        
        const newInput = newInputLine.querySelector('.command-input');
        this.currentInput = newInput;
        
        this.setupInputEvents(newInput);
        newInput.focus();
        
        // Reset auto-complete state
        this.autoCompleteIndex = -1;
        this.autoCompleteOptions = [];
        this.currentInputValue = '';
        
        terminalCore.scrollToBottom();
    }

    setupTerminalFocus() {
        this.terminal.addEventListener('click', () => {
            if (this.currentInput && !this.currentInput.disabled) {
                this.currentInput.focus();
            }
        });

        // Also focus on terminal when clicking anywhere in the right panel
        const rightPanel = document.querySelector('.right-panel');
        if (rightPanel) {
            rightPanel.addEventListener('click', (e) => {
                if (e.target === rightPanel || e.target.classList.contains('panel-header')) {
                    if (this.currentInput && !this.currentInput.disabled) {
                        this.currentInput.focus();
                    }
                }
            });
        }
    }

    setupContextMenu() {
        // Prevent default context menu and provide custom one if needed
        this.terminal.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            // You could implement a custom context menu here
            console.log('Terminal context menu - implement custom actions');
        });
    }

    showWelcomeMessage() {
        terminalCore.addOutput('╔═══════════════════════════════════════╗');
        terminalCore.addOutput('║         ENHANCED TERMINAL v1.0        ║');
        terminalCore.addOutput('╚═══════════════════════════════════════╝');
        terminalCore.addOutput('');
        terminalCore.addOutput('💡 Tips:');
        terminalCore.addOutput('  • Type commands and press Enter to execute');
        terminalCore.addOutput('  • Use ↑/↓ arrows for command history');
        terminalCore.addOutput('  • Press Tab for auto-completion');
        terminalCore.addOutput('  • Ctrl+C to cancel, Ctrl+L to clear');
        terminalCore.addOutput('  • Click anywhere in terminal to focus');
        terminalCore.addOutput('');
        terminalCore.addOutput('🚀 Ready for commands...');
        terminalCore.addOutput('');
    }

    // Public method to programmatically focus on input
    focus() {
        if (this.currentInput && !this.currentInput.disabled) {
            this.currentInput.focus();
        }
    }

    // Public method to clear the current input line
    clearCurrentInput() {
        if (this.currentInput) {
            this.currentInput.value = '';
            this.currentInputValue = '';
        }
    }

    // Public method to set the input value
    setInputValue(value) {
        if (this.currentInput) {
            this.currentInput.value = value;
            this.currentInputValue = value;
            this.moveCursorToEnd(this.currentInput);
        }
    }
}

// Create global instance
const inputHandler = new InputHandler();