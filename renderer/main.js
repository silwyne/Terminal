document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded');
    const inputLine = document.getElementById('command-input');
    if (!inputLine) {
      console.error('Input element #command-input not found!');
      return;
    }
    console.log('Input element found:', inputLine);
    setupInitialInput(inputLine);
    setupTerminalFocus();
    updateSystemStats();
    setInterval(updateSystemStats, 2000);
  });
  