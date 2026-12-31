# Session Summary — What We Have Done

A brief overview of the current CI/CD & Debian server setup progress.

## 1. VirtualBox & Debian 13 Server Setup (Completed)
- Downloaded `debian-13.8.0-amd64-netinst.iso` and installed minimal Debian 13 (no GUI) on VirtualBox VM (`debianCICD`).
- Configured `sudo` access for `mohdaffan` and enabled `openssh-server`.
- Verified memory and swap (`free -h`: ~1.9 GiB RAM, 1.6 GiB swap).
- Configured VirtualBox NAT Port Forwarding (`Host 22 -> Guest 22`).
- Added an on-demand `ssh` function in PowerShell `$PROFILE` so `ssh mohdaffan@localhost` automatically starts `debianCICD` headlessly when stopped and connects.

## 2. Node.js App & Unit Tests (Completed)
- Configured `package.json` with `"type": "module"` (`express` dependency, `start` and `test` scripts).
- Created `src/server.js` with `GET /` and `GET /health` endpoints.
- Added `.gitignore` (`node_modules/`, `.env`, `*.log`).
- Added `test/server.test.js` using `node:test` and `node:assert/strict` and verified `npm test` passes (`2/2`).
