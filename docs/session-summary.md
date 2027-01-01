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

## 3. Manual Deployment on Debian VM (Completed)
- Installed `git`, `curl`, and Node.js 22 on Debian (`setup_22.x`).
- Cloned `cicd-nodejs-practice` and pulled `main`.
- Ran manual workflow on the VM:
  - `npm ci` → `npm test` → `npm start`
- Verified the running server at `http://192.168.56.101:3000/` and `GET /health` (using VM IP `192.168.56.101` for direct host-to-VM access).

## 4. GitHub Actions CI, Debugging & Caching (Completed)
- Added `.github/workflows/ci.yml` (`Node.js CI`) triggered on `push` and `pull_request` to `main` (`actions/checkout@v4`, `actions/setup-node@v4` with Node 22 + `cache: 'npm'`, `npm ci`, `npm test`).
- Practiced intentional CI failure debugging on branch `test/ci-failure` via PR: inspected the failed `AssertionError` in GitHub Actions logs, fixed `test/server.test.js`, and verified the check turned green.
- Added `actions/upload-artifact@v4` (`test-results` + `app-bundle`), a `package` job (`needs: test`, `if: success() && github.event_name == 'push'`), and covered `${{ secrets.* }}` vs `${{ vars.* }}`.

## 5. Automated SSH Deployment to Debian VM (Completed)
- Configured `cicd-app.service` (`systemd`) on Debian VM with passwordless `systemctl restart cicd-app` for `mohdaffan`.
- Configured dedicated SSH deploy key (`~/.ssh/github_deploy`) and Tailscale mesh (`TS_AUTHKEY`) so GitHub Actions (`ubuntu-latest`) can SSH into the local VM like a cloud VM.
- Added `deploy` job (`tailscale/github-action@v3` + `appleboy/ssh-action@v1`) in `.github/workflows/ci.yml` using `VM_HOST`, `VM_USER`, `VM_SSH_KEY`, and `TS_AUTHKEY` secrets.
- Added `GET /deploy-check` endpoint (`test/server.test.js` `3/3` pass) and verified end-to-end auto-deploy on `http://192.168.56.101:3000/deploy-check`.
- Installed and configured **Nginx** as a reverse proxy (`port 80 -> 127.0.0.1:3000`) so the app is reachable directly at `http://192.168.56.101/` without `:3000`.

## 6. Docker & GHCR (Completed)
- Added `Dockerfile` (`node:22-alpine`, `npm ci --omit=dev`) and `.dockerignore`.
- Added `docker` job in `.github/workflows/ci.yml` (`docker/login-action@v3` + `docker/build-push-action@v6`) to build and push `:latest` and `:<sha>` images to `ghcr.io` using `GITHUB_TOKEN`.
- Installed Docker on the Debian VM and updated the `deploy` job (`needs: [test, docker]`) to pull and run the `ghcr.io` container (`cicd-app`) on port `3000` behind Nginx.
