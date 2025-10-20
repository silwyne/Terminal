// Main application entry point - Enhanced Terminal
const { ipcRenderer } = require('electron');

class EnhancedTerminal {
    constructor() {
        this.isInitialized = false;
        this.systemStatsInterval = null;
    }

    async initialize() {
        if (this.isInitialized) return;

        console.log('🚀 Initializing Enhanced Terminal...');
        
        try {
            // Initialize terminal components
            this.initializeTerminal();
            
            // Initialize system monitoring
            this.initializeSystemMonitoring();
            
            // Initialize file explorer
            this.initializeFileExplorer();
            
            // Initialize network map
            this.initializeNetworkMap();
            
            // Setup global error handling
            this.setupErrorHandling();
            
            // Setup IPC communication
            this.setupIpcHandlers();
            
            this.isInitialized = true;
            console.log('✅ Enhanced Terminal initialized successfully!');
            
        } catch (error) {
            console.error('❌ Failed to initialize Enhanced Terminal:', error);
            this.showError('Initialization failed: ' + error.message);
        }
    }

    initializeTerminal() {
        // Initialize the terminal input handler
        inputHandler.initialize();
        
        // Add some sample commands to history for demonstration
        terminalCore.addToHistory('ls -la');
        terminalCore.addToHistory('pwd');
        terminalCore.addToHistory('echo "Hello World"');
        terminalCore.addToHistory('node --version');
        terminalCore.addToHistory('git status');
        
        // Setup global keyboard shortcuts
        this.setupGlobalShortcuts();
    }

    initializeSystemMonitoring() {
        // Start system stats monitoring
        this.updateSystemStats();
        this.systemStatsInterval = setInterval(() => {
            this.updateSystemStats();
        }, 2000); // Update every 2 seconds

        console.log('📊 System monitoring initialized');
    }

    initializeFileExplorer() {
        const fileList = document.getElementById('file-list');
        if (!fileList) return;

        // Add click handlers to file items
        const fileItems = fileList.querySelectorAll('.file-item');
        fileItems.forEach(item => {
            item.addEventListener('click', () => {
                this.handleFileItemClick(item.textContent);
            });
            
            // Add double-click handler
            item.addEventListener('dblclick', () => {
                this.handleFileItemDoubleClick(item.textContent);
            });
        });

        console.log('📁 File explorer initialized');
    }

    initializeNetworkMap() {
        const networkNodes = document.getElementById('network-nodes');
        if (!networkNodes) return;

        // Add click handlers to network nodes
        const nodes = networkNodes.querySelectorAll('.node');
        nodes.forEach(node => {
            node.addEventListener('click', () => {
                this.handleNodeClick(node.textContent);
            });
        });

        console.log('🌐 Network map initialized');
    }

    setupGlobalShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Global Ctrl+Shift+L to clear entire terminal
            if (e.ctrlKey && e.shiftKey && e.key === 'L') {
                e.preventDefault();
                this.clearEntireTerminal();
            }
            
            // Global Ctrl+Shift+R to restart terminal
            if (e.ctrlKey && e.shiftKey && e.key === 'R') {
                e.preventDefault();
                this.restartTerminal();
            }
            
            // Global Ctrl+Shift+I to show system info
            if (e.ctrlKey && e.shiftKey && e.key === 'I') {
                e.preventDefault();
                this.showSystemInfo();
            }
        });
    }

    setupIpcHandlers() {
        // Handle messages from main process
        if (ipcRenderer) {
            ipcRenderer.on('terminal-command', (event, command) => {
                this.executeRemoteCommand(command);
            });
            
            ipcRenderer.on('system-stats-update', (event, stats) => {
                this.updateSystemStatsDisplay(stats);
            });
            
            ipcRenderer.on('terminal-clear', () => {
                this.clearEntireTerminal();
            });
        }
    }

    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            terminalCore.addOutput(`❌ Error: ${event.error.message}`);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            terminalCore.addOutput(`❌ Promise rejection: ${event.reason}`);
        });
    }

    async updateSystemStats() {
        try {
            // Simulate system stats - in a real app, you'd get this from the system
            const stats = {
                cpu: Math.floor(Math.random() * 100),
                memory: Math.floor(Math.random() * 100),
                disk: Math.floor(Math.random() * 100),
                network: Math.random() > 0.1 ? 'Online' : 'Offline',
                uptime: this.formatUptime(Date.now() - performance.timing.navigationStart)
            };
            
            this.updateSystemStatsDisplay(stats);
            
        } catch (error) {
            console.error('Error updating system stats:', error);
        }
    }

    updateSystemStatsDisplay(stats) {
        const elements = {
            'cpu-usage': `${stats.cpu}%`,
            'memory-usage': `${stats.memory}%`,
            'disk-usage': `${stats.disk}%`,
            'network-status': stats.network,
            'system-uptime': stats.uptime
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
                
                // Add visual indicators for high usage
                if (id.includes('usage') && parseInt(value) > 80) {
                    element.style.color = '#ff6b6b';
                    element.style.fontWeight = 'bold';
                } else if (id.includes('usage') && parseInt(value) > 60) {
                    element.style.color = '#ffd93d';
                } else {
                    element.style.color = '#00ffea';
                }
                
                // Network status color
                if (id === 'network-status') {
                    element.style.color = value === 'Online' ? '#00ff9d' : '#ff6b6b';
                }
            }
        });
    }

    formatUptime(ms) {
        const seconds = Math.floor(ms / 1000);
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    }

    handleFileItemClick(fileName) {
        console.log('File clicked:', fileName);
        terminalCore.addOutput(`📁 Selected: ${fileName}`);
        
        // Update terminal input with the file path
        if (fileName.includes('📁')) {
            const folderName = fileName.replace('📁', '').trim();
            inputHandler.setInputValue(`cd ${folderName}`);
        } else {
            const fileNameClean = fileName.replace('📄', '').trim();
            inputHandler.setInputValue(`cat ${fileNameClean}`);
        }
        
        inputHandler.focus();
    }

    handleFileItemDoubleClick(fileName) {
        console.log('File double-clicked:', fileName);
        terminalCore.addOutput(`🚀 Opening: ${fileName}`);
        
        // Simulate opening file/folder
        if (fileName.includes('📁')) {
            const folderName = fileName.replace('📁', '').trim();
            commandExecutor.executeCommand(`ls -la ${folderName}`);
        } else {
            const fileNameClean = fileName.replace('📄', '').trim();
            commandExecutor.executeCommand(`open ${fileNameClean}`);
        }
    }

    handleNodeClick(nodeInfo) {
        console.log('Node clicked:', nodeInfo);
        const ipMatch = nodeInfo.match(/(\d+\.\d+\.\d+\.\d+)/);
        if (ipMatch) {
            const ip = ipMatch[1];
            terminalCore.addOutput(`🌐 Selected node: ${ip}`);
            inputHandler.setInputValue(`ping ${ip}`);
            inputHandler.focus();
        }
    }

    executeRemoteCommand(command) {
        terminalCore.addOutput(`🔗 Remote command: ${command}`);
        commandExecutor.executeCommand(command);
    }

    clearEntireTerminal() {
        terminalCore.clearTerminal();
        inputHandler.createNewInput();
        terminalCore.addOutput('🧹 Terminal cleared');
        inputHandler.showWelcomeMessage();
    }

    restartTerminal() {
        terminalCore.clearTerminal();
        terminalCore.commandHistory = [];
        terminalCore.historyIndex = -1;
        inputHandler.initialize();
        terminalCore.addOutput('🔄 Terminal restarted');
    }

    showSystemInfo() {
        terminalCore.addOutput('');
        terminalCore.addOutput('🖥️  SYSTEM INFORMATION');
        terminalCore.addOutput('====================');
        terminalCore.addOutput(`Platform: ${process.platform}`);
        terminalCore.addOutput(`Architecture: ${process.arch}`);
        terminalCore.addOutput(`Node.js: ${process.version}`);
        terminalCore.addOutput(`Electron: ${process.versions.electron}`);
        terminalCore.addOutput(`Chrome: ${process.versions.chrome}`);
        terminalCore.addOutput(`Memory: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`);
        terminalCore.addOutput('');
    }

    showError(message) {
        terminalCore.addOutput(`❌ ERROR: ${message}`);
    }

    // Cleanup method for when the app closes
    destroy() {
        if (this.systemStatsInterval) {
            clearInterval(this.systemStatsInterval);
        }
        console.log('👋 Enhanced Terminal destroyed');
    }
}

// Create global instance
const enhancedTerminal = new EnhancedTerminal();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    await enhancedTerminal.initialize();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    enhancedTerminal.destroy();
});

// Export for use in other modules if needed
module.exports = { EnhancedTerminal, enhancedTerminal };