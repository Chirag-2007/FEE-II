# GitHub Dashboard

A React + Vite clone of the GitHub home dashboard, driven by the public GitHub API.

## Run

    npm install
    cp .env.example .env     # set VITE_GITHUB_USER (and optionally VITE_GITHUB_TOKEN)
    npm run dev

Open http://localhost:5173

## What is live
- Header avatar and top repositories (GitHub REST API)
- Pull requests and issues you authored (search API, open/closed filter)

## What is static
- The changelog list and the Ask box (not connected to Copilot)

Unauthenticated API limits are low (60 requests/hour, 10 searches/minute). Add a token in `.env` if you hit them.
