const express = require('express');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const environment = process.env.NODE_ENV || 'development';

app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

app.get('/', (req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Cloud with Dax API</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #07111f;
      --panel: rgba(10, 18, 32, 0.92);
      --panel-border: rgba(148, 163, 184, 0.2);
      --text: #e5eefc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --success: #22c55e;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      font-family: Inter, Segoe UI, system-ui, -apple-system, sans-serif;
      background:
        radial-gradient(circle at top, rgba(56, 189, 248, 0.18), transparent 30%),
        radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.12), transparent 24%),
        linear-gradient(180deg, #06111f 0%, #0b1728 100%);
      color: var(--text);
      padding: 24px;
    }

    .card {
      width: min(720px, 100%);
      padding: 40px;
      border: 1px solid var(--panel-border);
      border-radius: 24px;
      background: var(--panel);
      box-shadow: 0 24px 80px rgba(2, 8, 23, 0.45);
      backdrop-filter: blur(14px);
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.12);
      color: #b9e6ff;
      font-size: 0.875rem;
      letter-spacing: 0.02em;
    }

    h1 {
      margin: 18px 0 10px;
      font-size: clamp(2.2rem, 6vw, 3.8rem);
      line-height: 1.05;
    }

    .brand {
      margin: 0;
      font-size: 1.25rem;
      color: var(--muted);
    }

    .subtext {
      margin: 14px 0 0;
      color: var(--muted);
      font-size: 1rem;
      line-height: 1.6;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 28px;
    }

    .item {
      padding: 16px;
      border-radius: 18px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.14);
    }

    .label {
      display: block;
      color: var(--muted);
      font-size: 0.85rem;
      margin-bottom: 6px;
    }

    .value {
      font-size: 1.06rem;
      font-weight: 600;
    }

    .status {
      color: var(--success);
    }

    @media (max-width: 640px) {
      .card { padding: 28px 20px; }
      .grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="eyebrow">Cloud with Dax • AWS EC2 deployment</div>
    <h1>🚀 API Successfully Deployed</h1>
    <p class="brand">Cloud with Dax</p>
    <p class="subtext">Running on AWS EC2 with a clean production-style Express API.</p>

    <section class="grid" aria-label="deployment details">
      <div class="item">
        <span class="label">Environment</span>
        <span class="value">Production</span>
      </div>
      <div class="item">
        <span class="label">Status</span>
        <span class="value status">Online</span>
      </div>
      <div class="item">
        <span class="label">Server</span>
        <span class="value">AWS EC2</span>
      </div>
      <div class="item">
        <span class="label">Runtime</span>
        <span class="value">Node.js</span>
      </div>
    </section>
  </main>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'cloud-with-dax-api',
    environment,
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    node_version: process.version,
    platform: process.platform,
    message: 'API is running successfully'
  });
});

app.get('/api/info', (req, res) => {
  res.status(200).json({
    name: 'Cloud with Dax API',
    version: '1.0.0',
    environment,
    runtime: 'Node.js',
    framework: 'Express',
    status: 'online'
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.originalUrl
  });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);

  const isProduction = environment === 'production';
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    status: 'error',
    message: isProduction ? 'Internal server error' : err.message || 'Internal server error'
  });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log('Cloud with Dax API');
  console.log(`Server running on port ${port}`);
  console.log(`Environment: ${environment}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down server...`);

  server.close(() => {
    console.log('Server closed successfully');
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));