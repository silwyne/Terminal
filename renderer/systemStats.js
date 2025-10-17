// /renderer/systemStats.js
const os = require('os');
const { getDiskUsage } = require('./diskUsage');

const cpuUsageElem = document.getElementById('cpu-usage');
const memoryUsageElem = document.getElementById('memory-usage');
const diskUsageElem = document.getElementById('disk-usage');
const networkStatusElem = document.getElementById('network-status');
const uptimeElem = document.getElementById('system-uptime');

function updateSystemStats() {
    try {
        // CPU Usage
        const cpuLoadPercent = ((os.loadavg()[0] / os.cpus().length) * 100).toFixed(1);
        cpuUsageElem.textContent = `${cpuLoadPercent}%`;

        // Memory Usage
        const totalMem = os.totalmem();
        const freeMem = os.freemem();
        const usedMemPercent = (((totalMem - freeMem) / totalMem) * 100).toFixed(1);
        memoryUsageElem.textContent = `${usedMemPercent}%`;

        // Disk Usage
        getDiskUsage()
            .then(usagePercent => diskUsageElem.textContent = `${usagePercent}%`)
            .catch(() => diskUsageElem.textContent = 'N/A');

        // Network Status
        const isOnline = navigator.onLine;
        networkStatusElem.textContent = isOnline ? 'Online' : 'Offline';
        networkStatusElem.style.color = isOnline ? '#00ff00' : '#ff4444';

        // System Uptime
        const uptimeSeconds = os.uptime();
        const hours = Math.floor(uptimeSeconds / 3600);
        const minutes = Math.floor((uptimeSeconds % 3600) / 60);
        uptimeElem.textContent = `${hours}h ${minutes}m`;
    } catch (error) {
        console.error('Error updating system stats:', error);
    }
}

module.exports = { updateSystemStats };
