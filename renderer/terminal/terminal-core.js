class TerminalCore {
    constructor() {
        this.terminal = document.getElementById('terminal');
        this.commandHistory = [];
        this.historyIndex = -1;
    }

    addOutput(text) {
        const line = document.createElement('div');
        line.className = 'line';
        line.textContent = text;
        this.terminal.appendChild(line);
        this.scrollToBottom();
    }

    clearTerminal() {
        this.terminal.innerHTML = '';
    }

    scrollToBottom() {
        this.terminal.scrollTop = this.terminal.scrollHeight;
    }

    addToHistory(command) {
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;
    }

    getPreviousCommand() {
        if (this.commandHistory.length === 0) return '';
        
        if (this.historyIndex > 0) {
            this.historyIndex--;
        }
        return this.commandHistory[this.historyIndex] || '';
    }

    getNextCommand() {
        if (this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
            return this.commandHistory[this.historyIndex];
        } else {
            this.historyIndex = this.commandHistory.length;
            return '';
        }
    }
}

// Create global instance
const terminalCore = new TerminalCore();