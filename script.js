document.addEventListener('DOMContentLoaded', () => {
    const commandInput = document.getElementById('commandInput');
    const executeBtn = document.getElementById('executeBtn');
    const output = document.getElementById('output');

    executeBtn.addEventListener('click', async () => {
        const command = commandInput.value.trim();
        if (!command) {
            output.textContent = 'Please enter a command';
            return;
        }

        try {
            // Make a request to your backend server
            const response = await fetch('/execute', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ command: command })
            });

            const data = await response.json();
            if (data.error) {
                output.textContent = `Error: ${data.error}`;
            } else {
                output.textContent = data.output;
            }
        } catch (error) {
            output.textContent = `Error: ${error.message}`;
        }
    });

    // Allow executing command with Enter key
    commandInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            executeBtn.click();
        }
    });
});