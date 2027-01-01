# Docker & GHCR — Notes

## 1. What are Docker and GHCR?
- **Docker:** Packages your app (`src/`), its dependencies (`node_modules`), and Node.js 22 into a single portable **container image** using a `Dockerfile`.
- **GHCR (`ghcr.io` — GitHub Container Registry):** An online registry built into GitHub (similar to Docker Hub) where your built Docker images are stored under the **Packages** tab.

---

## 2. Why do we use Docker & GHCR?
- **Runs the same everywhere:** No "works on my machine" issues — the exact same image runs on Windows, GitHub Actions, or any Linux server.
- **No manual server setup:** Any server with Docker installed can run your app immediately without installing Node.js or Git.
- **Versioned releases:** Every push to `main` builds and tags both `:latest` and `:<commit-sha>`.

---

## 3. How it works in this project
1. **`.dockerignore`** skips unnecessary files (`node_modules`, `.git`, `docs`, `test`, `.env`) so the image stays small.
2. **`Dockerfile`** builds a lightweight `node:22-alpine` image, runs `npm ci --omit=dev`, copies `src/`, and starts the server on port `3000`.
3. **`.github/workflows/ci.yml` (`docker` + `deploy` jobs):**
   - `docker` runs after `test` passes on a push to `main`, logs into `ghcr.io` using `${{ secrets.GITHUB_TOKEN }}`, and pushes `ghcr.io/mohdaffan01/cicd-nodejs-practice:latest` and `:<sha>`.
   - `deploy` (`needs: [test, docker]`) SSHs into the Debian VM, pulls `:latest` from `ghcr.io`, and restarts the `cicd-app` container on port `3000` (served by Nginx on port `80`).

### Run the Published Image Anywhere
```bash
docker pull ghcr.io/mohdaffan01/cicd-nodejs-practice:latest
docker run --rm -p 3000:3000 ghcr.io/mohdaffan01/cicd-nodejs-practice:latest
```
*(Note: If the package is Private, run `docker login ghcr.io` first or change its visibility to Public in GitHub Package Settings.)*
