# Tailscale — Notes

## 1. Why Tailscale Is Needed
- A VirtualBox VM IP (`192.168.56.101` or a Wi-Fi Bridged `192.168.1.x`) is a **private IP**.
- It is only reachable inside your laptop or local Wi-Fi network — **GitHub Actions** (running on the internet) cannot SSH into a private IP directly.

## 2. How Tailscale Solves It
- Tailscale creates an **encrypted private mesh VPN** between your VM and the GitHub Actions runner.
- The VM gets a Tailscale IP (`100.x.x.x`).
- During deployment, the GitHub runner joins Tailscale using `TS_AUTHKEY` and SSHs directly into the VM to run `git pull` and `systemctl restart`.

```text
GitHub Runner (ubuntu-latest)
        │
        │  (joins via TS_AUTHKEY)
        ▼
Tailscale Mesh (100.x.x.x)
        │
        │  (Encrypted SSH - Port 22)
        ▼
Debian VM (debianCICD) ──► git pull + restart app
```

## 3. Real Cloud VPS vs VirtualBox VM
| Setup | IP Type | Tailscale Needed? |
| --- | --- | --- |
| **VirtualBox VM (Local)** | Private IP (`192.168.x.x`) | **Yes** (to allow SSH from GitHub Actions) |
| **Real VPS (AWS / DigitalOcean)** | Public IP (`13.234.x.x`) | **No** (GitHub Actions SSHs directly to the Public IP) |
