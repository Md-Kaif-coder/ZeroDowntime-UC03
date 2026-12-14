const express = require("express");
const app = express();

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );

app.get("/", (req, res) => {
  const version = escapeHtml(process.env.APP_VERSION || "v2");
  const environment = escapeHtml(
    (process.env.APP_ENV || "GREEN").toUpperCase(),
  );

  const isGreen = environment === "GREEN";

  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#080d19">
    <meta name="description" content="ZeroDowntime Blue-Green Deployment Dashboard">
    <title>ZeroDowntime | Deployment Dashboard</title>

    <style>
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        :root {
            --bg: #080d19;
            --panel: #101a2b;
            --panel2: #142138;
            --border: #23334c;
            --text: #f1f5ff;
            --muted: #8998b1;
            --blue: #5797ff;
            --green: #27d69a;
            --purple: #a78bfa;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background:
                radial-gradient(ellipse at 15% 0%, #14294b 0%, transparent 38%),
                radial-gradient(ellipse at 90% 25%, #102b2b 0%, transparent 32%),
                var(--bg);
            color: var(--text);
            font-family: 'DM Sans', sans-serif;
            min-height: 100vh;
        }

        .wrapper {
            max-width: 1180px;
            margin: auto;
            padding: 0 28px;
        }

        nav {
            height: 76px;
            border-bottom: 1px solid rgba(137,152,177,.14);
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            font-family: 'Space Grotesk', sans-serif;
            font-size: 20px;
            font-weight: 700;
        }

        .logo {
            height: 39px;
            width: 39px;
            border-radius: 12px;
            display: grid;
            place-items: center;
            background: linear-gradient(135deg,#448cff,#8068ff);
            font-size: 21px;
            box-shadow: 0 5px 25px #448cff40;
        }

        .nav-right {
            display: flex;
            align-items: center;
            gap: 10px;
            color: var(--muted);
            font-size: 13px;
        }

        .pill {
            border: 1px solid #235c4d;
            color: var(--green);
            background: #12352c;
            padding: 8px 13px;
            border-radius: 30px;
            font-size: 12px;
            font-weight: 700;
        }

        .hero {
            padding: 68px 0 36px;
        }

        .eyebrow {
            color: var(--green);
            text-transform: uppercase;
            font-size: 11px;
            letter-spacing: 2px;
            font-weight: 700;
            margin-bottom: 17px;
        }

        h1 {
            font-family: 'Space Grotesk', sans-serif;
            font-size: clamp(36px,5vw,55px);
            line-height: 1.12;
            letter-spacing: -2px;
            max-width: 700px;
        }

        h1 span {
            background: linear-gradient(90deg,#68a8ff,#54dfb0);
            color: transparent;
            background-clip: text;
        }

        .subtitle {
            color: var(--muted);
            margin-top: 17px;
            line-height: 1.8;
            max-width: 650px;
            font-size: 15px;
        }

        .section-heading {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 30px 0 17px;
        }

        h2 {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 18px;
        }

        .small {
            color: var(--muted);
            font-size: 12px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(3,minmax(0,1fr));
            gap: 16px;
        }

        .card {
            background: linear-gradient(145deg,#142138,#0e1728);
            border: 1px solid var(--border);
            border-radius: 17px;
            padding: 23px;
            transition: transform .2s,border-color .2s;
        }

        .card:hover {
            transform: translateY(-3px);
            border-color: #536b8e;
        }

        .card-label {
            color: var(--muted);
            font-size: 12px;
            margin-bottom: 18px;
        }

        .big {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 28px;
            font-weight: 700;
        }

        .blue-text { color: var(--blue); }
        .green-text { color: var(--green); }
        .purple-text { color: var(--purple); }

        .subtext {
            color: var(--muted);
            font-size: 12px;
            margin-top: 8px;
        }

        .environment {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 17px;
        }

        .env-dot {
            height: 9px;
            width: 9px;
            border-radius: 50%;
            display: inline-block;
            margin-right: 7px;
        }

        .active {
            border-color: #258766;
            background: linear-gradient(145deg,#12342f,#101a2b);
        }

        .pipeline {
            display: grid;
            grid-template-columns: repeat(4,1fr);
            gap: 12px;
            margin-top: 20px;
        }

        .stage {
            background: #0b1423;
            border: 1px solid var(--border);
            border-radius: 13px;
            padding: 20px 12px;
            text-align: center;
        }

        .stage-icon {
            font-size: 23px;
            margin-bottom: 11px;
        }

        .stage-name {
            font-size: 13px;
            font-weight: 700;
        }

        .stage-info {
            font-size: 10px;
            color: var(--muted);
            margin-top: 7px;
        }

        .architecture {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 22px;
        }

        .node {
            flex: 1;
            min-width: 0;
            text-align: center;
            background: #0b1423;
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 19px 8px;
        }

        .node-icon {
            font-size: 24px;
            margin-bottom: 8px;
        }

        .node strong {
            display: block;
            font-size: 12px;
        }

        .node small {
            color: var(--muted);
            font-size: 10px;
        }

        .arrow {
            color: var(--blue);
            font-size: 20px;
        }

        .health-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 0;
            border-bottom: 1px solid var(--border);
            font-size: 13px;
        }

        .health-row:last-child {
            border: 0;
        }

        footer {
            border-top: 1px solid var(--border);
            margin-top: 65px;
            padding: 27px 0;
            color: var(--muted);
            font-size: 12px;
            display: flex;
            justify-content: space-between;
            gap: 15px;
        }

        @media(max-width:750px) {
            .grid { grid-template-columns: 1fr; }
            .pipeline { grid-template-columns: repeat(2,1fr); }
            .architecture { flex-direction: column; }
            .node { width: 100%; }
            .arrow { transform: rotate(90deg); }
            .hero { padding-top: 45px; }
        }

        @media(max-width:450px) {
            .wrapper { padding: 0 17px; }
            nav { height: 65px; }
            .brand { font-size: 17px; }
            .nav-right .nav-label { display: none; }
            footer { flex-direction: column; }
        }
    </style>
</head>

<body>
    <div class="wrapper">

        <nav>
            <div class="brand">
                <div class="logo">⚡</div>
                ZeroDowntime
            </div>

            <div class="nav-right">
                <span class="nav-label">Production Environment</span>
                <span class="pill">● SYSTEM ONLINE</span>
            </div>
        </nav>

        <section class="hero">
            <div class="eyebrow">AWS CLOUD DEPLOYMENT PLATFORM</div>

            <h1>Deploy faster.<br>
                Stay <span>available.</span>
            </h1>

            <p class="subtitle">
                A Blue-Green deployment platform built with AWS.
                Automating application releases, validating deployments,
                and minimizing production downtime.
            </p>
        </section>

        <div class="section-heading">
            <h2>Deployment Overview</h2>
            <span class="small">Runtime configuration</span>
        </div>

        <section class="grid">

            <div class="card">
                <div class="card-label">APPLICATION VERSION</div>
                <div class="big blue-text">${version}</div>
                <div class="subtext">Currently running release</div>
            </div>

            <div class="card">
                <div class="card-label">ACTIVE ENVIRONMENT</div>
                <div class="big ${isGreen ? "green-text" : "blue-text"}">
                    ${environment}
                </div>
                <div class="subtext">Configured application environment</div>
            </div>

            <div class="card">
                <div class="card-label">APPLICATION HEALTH</div>
                <div class="big green-text">Healthy</div>
                <div class="subtext">HTTP health endpoint available</div>
            </div>

        </section>

        <div class="section-heading">
            <h2>Blue-Green Environments</h2>
            <span class="small">Deployment model</span>
        </div>

        <section class="grid">

            <div class="card ${!isGreen ? "active" : ""}">
                <div class="environment">
                    <span class="blue-text">● BLUE ENVIRONMENT</span>
                    <span class="small">${!isGreen ? "Configured active" : "Standby role"}</span>
                </div>
                <div class="big blue-text">BLUE</div>
                <div class="subtext">Original application environment</div>
            </div>

            <div class="card ${isGreen ? "active" : ""}">
                <div class="environment">
                    <span class="green-text">● GREEN ENVIRONMENT</span>
                    <span class="small">${isGreen ? "Configured active" : "Standby role"}</span>
                </div>
                <div class="big green-text">GREEN</div>
                <div class="subtext">Replacement application environment</div>
            </div>

            <div class="card">
                <div class="card-label">DEPLOYMENT STRATEGY</div>
                <div class="big purple-text">Blue-Green</div>
                <div class="subtext">Controlled traffic switching</div>
            </div>

        </section>

        <div class="section-heading">
            <h2>CI/CD Pipeline</h2>
            <span class="small">Release workflow</span>
        </div>

        <section class="card">
            <p class="small">
                Automated delivery workflow with production approval.
                Stage indicators below represent the configured pipeline,
                not live AWS execution telemetry.
            </p>

            <div class="pipeline">
                <div class="stage">
                    <div class="stage-icon">⌘</div>
                    <div class="stage-name">Source</div>
                    <div class="stage-info">GitHub</div>
                </div>

                <div class="stage">
                    <div class="stage-icon">⚙</div>
                    <div class="stage-name">Build</div>
                    <div class="stage-info">CodeBuild</div>
                </div>

                <div class="stage">
                    <div class="stage-icon">✓</div>
                    <div class="stage-name">Approval</div>
                    <div class="stage-info">Manual review</div>
                </div>

                <div class="stage">
                    <div class="stage-icon">🚀</div>
                    <div class="stage-name">Deploy</div>
                    <div class="stage-info">CodeDeploy</div>
                </div>
            </div>
        </section>

        <div class="section-heading">
            <h2>Infrastructure Architecture</h2>
            <span class="small">Application request flow</span>
        </div>

        <section class="card">
            <div class="architecture">

                <div class="node">
                    <div class="node-icon">🌐</div>
                    <strong>Internet</strong>
                    <small>HTTP Requests</small>
                </div>

                <div class="arrow">→</div>

                <div class="node">
                    <div class="node-icon">⚖️</div>
                    <strong>Load Balancer</strong>
                    <small>Application LB</small>
                </div>

                <div class="arrow">→</div>

                <div class="node">
                    <div class="node-icon">☁️</div>
                    <strong>EC2 / ASG</strong>
                    <small>Compute layer</small>
                </div>

                <div class="arrow">→</div>

                <div class="node">
                    <div class="node-icon">🟢</div>
                    <strong>Node.js</strong>
                    <small>Port 3000</small>
                </div>

            </div>
        </section>

        <div class="section-heading">
            <h2>System Checks</h2>
            <span class="small">Application-level information</span>
        </div>

        <section class="card">
            <div class="health-row">
                <span>Application server</span>
                <span class="green-text">● Running</span>
            </div>
            <div class="health-row">
                <span>Health endpoint</span>
                <span class="green-text">● Available</span>
            </div>
            <div class="health-row">
                <span>Application version</span>
                <strong>${version}</strong>
            </div>
            <div class="health-row">
                <span>Runtime environment</span>
                <strong>${environment}</strong>
            </div>
        </section>

        <footer>
            <span>© 2026 ZeroDowntime · DevOps Project UC03</span>
            <span>Powered by AWS · Node.js · Terraform</span>
        </footer>

    </div>
</body>
</html>`);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    version: process.env.APP_VERSION || "v2",
    environment: process.env.APP_ENV || "GREEN",
  });
});

module.exports = app;
