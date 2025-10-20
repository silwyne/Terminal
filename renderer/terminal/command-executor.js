const { exec } = require('child_process');

class CommandExecutor {
    constructor() {
        this.isExecuting = false;
    }

    executeCommand(cmd) {
        if (!cmd.trim()) {
            return false;
        }

        // Add command to history
        terminalCore.addToHistory(cmd);
        
        // Show the command that was executed
        terminalCore.addOutput(`$ ${cmd}`);
        this.isExecuting = true;

        return new Promise((resolve) => {
            exec(cmd, (error, stdout, stderr) => {
                if (error) {
                    terminalCore.addOutput(`Error: ${error.message}`);
                }
                if (stderr && stderr.trim()) {
                    terminalCore.addOutput(stderr);
                }
                if (stdout && stdout.trim()) {
                    terminalCore.addOutput(stdout);
                }
                
                this.isExecuting = false;
                resolve();
            });
        });
    }

    isBusy() {
        return this.isExecuting;
    }
}

// Create global instance
const commandExecutor = new CommandExecutor();