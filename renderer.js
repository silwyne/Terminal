const { exec } = require('child_process');
const os = require('os');

// Cache DOM elements for performance
const terminal = document.getElementById('terminal');
const inputLine = document.getElementById('command-input');
const cpuUsageElem = document.getElementById('cpu-usage');
const memoryUsageElem = document.getElementById('memory-usage');
const diskUsageElem = document.getElementById('disk-usage');
const networkStatusElem = document.getElementById('network-status');
const uptimeElem = document.getElementById('system-uptime');

// Initialize system monitoring every 2 seconds
updateSystemStats();
setInterval(updateSystemStats, 2000);

function updateSystemStats() {
    try {
        // CPU Usage (% of one-minute load average per CPU core)
        const cpuLoadPercent = ((os.loadavg()[0] / os.cpus().length) * 100).toFixed(1);
        cpuUsageElem.textContent = `${cpuLoadPercent}%`;

        // Memory Usage (% used)
        const totalMem = os.totalmem();
        const freeMem = os.freemem();
        const usedMemPercent = (((totalMem - freeMem) / totalMem) * 100).toFixed(1);
        memoryUsageElem.textContent = `${usedMemPercent}%`;

        // Disk Usage - Placeholder: real implementation varies by OS
        getDiskUsage()
            .then(usagePercent => diskUsageElem.textContent = `${usagePercent}%`)
            .catch(() => diskUsageElem.textContent = 'N/A');

        // Network Status (online/offline)
        const isOnline = navigator.onLine;
        networkStatusElem.textContent = isOnline ? 'Online' : 'Offline';
        networkStatusElem.style.color = isOnline ? '#00ff00' : '#ff4444';

        // System Uptime (h m)
        const uptimeSeconds = os.uptime();
        const hours = Math.floor(uptimeSeconds / 3600);
        const minutes = Math.floor((uptimeSeconds % 3600) / 60);
        uptimeElem.textContent = `${hours}h ${minutes}m`;
    } catch (error) {
        console.error('Error updating system stats:', error);
    }
}

// Attempt to get disk usage (simplified example for Unix-like systems)
function getDiskUsage() {
    return new Promise((resolve, reject) => {
        exec('df -h /', (error, stdout) => {
            if (error) return reject(error);
            try {
                const lines = stdout.trim().split('\n');
                if (lines.length < 2) return reject(new Error('Unexpected df output'));

                // Example df output parsing: Filesystem Size Used Avail Use% Mounted on
                const parts = lines[1].split(/\s+/);
                const usePercentStr = parts[4]; // e.g. "45%"
                const usage = parseInt(usePercentStr.replace('%', ''), 10);
                if (isNaN(usage)) reject(new Error('Cannot parse disk usage'));
                else resolve(usage);
            } catch (e) {
                reject(e);
            }
        });
    });
}

// Terminal output helper: append line and scroll
const addOutput = text => {
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = text;
    terminal.appendChild(line);
    scrollToBottom();
};

// Scroll terminal view to the bottom
const scrollToBottom = () => {
    terminal.scrollTop = terminal.scrollHeight;
};

// Execute shell command and show output/errors
const executeCommand = cmd => {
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
};

// Create and append a new command prompt input line
const addNewPrompt = () => {
    const promptLine = document.createElement('div');
    promptLine.className = 'input-line';
    promptLine.innerHTML = '<span class="prompt">$ </span><input type="text" class="command-input" aria-label="Command input">';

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
};

// Remove initial input and start prompt cycle
inputLine.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        const cmd = inputLine.value.trim();
        inputLine.parentElement.remove(); // Remove initial input line
        if (cmd) {
            executeCommand(cmd);
        } else {
            addNewPrompt();
        }
    }
});

// Clicking anywhere on terminal focuses current input
terminal.addEventListener('click', () => {
    const activeInput = terminal.querySelector('.command-input:not(:disabled)');
    if (activeInput) activeInput.focus();
});
