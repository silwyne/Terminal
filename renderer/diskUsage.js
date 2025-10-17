// /renderer/diskUsage.js
const { exec } = require('child_process');

function getDiskUsage() {
    return new Promise((resolve, reject) => {
        exec('df -h /', (error, stdout) => {
            if (error) return reject(error);
            try {
                const lines = stdout.trim().split('\n');
                if (lines.length < 2) return reject(new Error('Unexpected df output'));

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

module.exports = { getDiskUsage };
