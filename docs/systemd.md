# systemd — Background Service Notes

## 1. What is `systemd`?
`systemd` is the service manager in Linux (Debian/Ubuntu) that starts and manages background programs automatically.

In our project, `cicd-app.service` runs `node src/server.js` in the background, so you do **not** need to run `npm start` manually in a terminal.

---

## 2. Why do we use `systemd`?
- **Auto-start on boot:** When the VM boots up, `cicd-app` starts automatically.
- **Runs 24/7:** Closing your SSH terminal does not stop the Node.js server.
- **Auto-restart on crash:** With `Restart=on-failure`, `systemd` restarts the app if it crashes.
- **Easy CI/CD restarts:** GitHub Actions can restart the app cleanly using `sudo systemctl restart cicd-app`.

*(Note: Nginx does **not** start your Node.js app — `systemd` keeps the app running on Port `3000`, and Nginx simply forwards Port `80` traffic to it.)*

---

## 3. How it is set up in this project
Service file: `/etc/systemd/system/cicd-app.service`

- `User=mohdaffan` — runs the app as `mohdaffan`.
- `WorkingDirectory=/home/mohdaffan/cicd-nodejs-practice` — project folder.
- `ExecStart=/usr/bin/node src/server.js` — command to start the server.
- `Restart=on-failure` — restarts automatically if the process crashes.
- `Environment=PORT=3000` — sets the port.

### Useful Commands
```bash
sudo systemctl status cicd-app --no-pager   # Check if running
sudo systemctl restart cicd-app             # Restart after code update
sudo journalctl -u cicd-app -n 20 --no-pager # View recent app logs
```
