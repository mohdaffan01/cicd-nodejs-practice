# CI/CD Learning Roadmap

**Approach:** One concept at a time → Basics + example → Hands-on → Verify → Debug failures.  
**Target Stack:** GitHub Actions, Node.js, Jenkins, Docker, GHCR, Debian 13 (VirtualBox, 3 GB RAM, NAT), SSH & Nginx.

## 1. GitHub Actions Basics
- [x] Repo + `.github/workflows/remote.yml` (`workflow_dispatch`)
- [x] YAML structure (`name`, `on`, `jobs`, `runs-on`, `steps`)
- [x] Triggers (`push`, `pull_request`) + `actions/checkout@v4`

## 2. Node.js CI Pipeline
- [x] Minimal Node.js app (`package.json`, `src/server.js`, `test/server.test.js`)
- [x] `actions/setup-node@v4`, `npm ci`, `npm test` on every push/PR
- [x] Debug an intentional pipeline failure

## 3. Caching, Secrets & Multi-Job
- [x] `npm` dependency cache + `upload-artifact`
- [x] `${{ secrets.* }}` vs `${{ vars.* }}`
- [x] Job dependencies (`needs:`) and conditions (`if:`)

## 4. Auto-Deploy to Debian VM (Next)
- [x] Debian 13 VM (SSH on-demand, 1.6 GiB swap, Node.js 22 installed)
- [x] Manual deploy & verify on Debian VM (`http://192.168.56.101:3000/`)
- [ ] Auto-pull & deploy on `push` to `main` (Self-hosted runner / Jenkins + systemd service + Nginx reverse proxy + health check)

## 5. Docker & GHCR
- [ ] `Dockerfile` + `.dockerignore` for Node.js
- [ ] Build & push image to `ghcr.io` via GitHub Actions

## Progress Log
| Date | Done | Next |
| --- | --- | --- |
| 2026-12-29 | `remote.yml`, `.claude/`, `Co-Authored-By` | Docs setup |
| 2026-12-30 | `docs/` + concise CI/CD roadmap + Debian VM setup | SSH + Node.js app |
| 2026-12-31 | Debian SSH auto-start, ESM Express server, `node --test` (2/2 pass), manual VM deploy verified (`http://192.168.56.101:3000/`), `ci.yml` + PR failure debugged, npm cache + artifacts + multi-job + `secrets` vs `vars` | Auto-deploy to Debian VM (`Section 4`) |
