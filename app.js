
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    const version = process.env.APP_VERSION || "v2";

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>ZeroDowntime | UC03</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: #0f172a;
                color: white;
                text-align: center;
            }
            .container {
                max-width: 750px;
                margin: 100px auto;
                padding: 40px 20px;
            }
            .card {
                background: #1e293b;
                padding: 35px;
                border-radius: 18px;
            }
            .status { color: #4ade80; }
            .version {
                font-size: 32px;
                color: #60a5fa;
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="card">
                <h1>ZeroDowntime</h1>
                <h2>Blue-Green Deployment Platform</h2>
                <p class="status">● Application Healthy</p>
                <p>Current Deployment</p>
                <div class="version">${version}</div>
                <p>Powered by AWS CI/CD</p>
            </div>
        </div>
    </body>
    </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        version: process.env.APP_VERSION || "v2"
    });
});

module.exports = app;
