# Cloud with Dax EC2 API

Small Node.js + Express REST API for an AWS EC2 deployment tutorial.

## Install

```bash
npm install
```

## Configure

Copy `.env.example` to `.env` and adjust values if needed.

```bash
PORT=3000
NODE_ENV=development
```

## Run

```bash
npm start
```

## Routes

- `GET /` - deployment success page
- `GET /health` - health report
- `GET /api/info` - API info

## EC2 Deployment

On Ubuntu EC2, install Node.js, clone this repo, create `.env`, run `npm install`, then start the app with `npm start`. Open the chosen port in the AWS Security Group so the server is reachable from outside the instance.