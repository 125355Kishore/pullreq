const express = require('express');
const { exec } = require('child_process');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('./'));

app.post('/execute', (req, res) => {
    const command = req.body.command;
    
    // Execute the command
    exec(command, (error, stdout, stderr) => {
        if (error) {
            return res.json({ error: error.message });
        }
        if (stderr) {
            return res.json({ error: stderr });
        }
        res.json({ output: stdout });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});