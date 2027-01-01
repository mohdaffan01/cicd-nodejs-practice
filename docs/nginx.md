# Nginx — Reverse Proxy Notes

## 1. What is Nginx?
Nginx is a fast web server and **reverse proxy** that sits in front of your backend application.

Think of it like a **receptionist at the main gate (Port 80)**: visitors arrive at the front door, and Nginx forwards their requests to your Node.js app running inside on **Port 3000**.

---

## 2. Why do we use Nginx?
- **Clean URLs (No `:3000`):** Users can visit `http://192.168.56.101/` instead of `http://192.168.56.101:3000/`.
- **Multiple Apps on One VM:** One Nginx server on Port 80 can route traffic to different apps (e.g., ports `3000`, `4000`, `5000`) based on domain name or URL path.
- **Security & HTTPS:** In production, your Node.js port stays hidden internally (`127.0.0.1:3000`), and Nginx handles SSL/HTTPS certificates.

---

## 3. How it works in this project
```text
Browser (http://192.168.56.101/)
        │
        ▼  Port 80 (HTTP)
     Nginx (/etc/nginx/sites-available/cicd-app)
        │
        ▼  proxy_pass http://127.0.0.1:3000
  Node.js App (cicd-app.service)
```

### Setup Steps Used
1. Install Nginx:
   ```bash
   sudo apt update && sudo apt install -y nginx
   ```
2. Create site config `/etc/nginx/sites-available/cicd-app`:
   - `listen 80;` — listen on default HTTP port 80.
   - `server_name _;` — accept requests for any IP/domain.
   - `proxy_pass http://127.0.0.1:3000;` — forward all traffic to the local Node.js app.
3. Enable the config, test syntax, and reload:
   ```bash
   sudo ln -sf /etc/nginx/sites-available/cicd-app /etc/nginx/sites-enabled/cicd-app
   sudo rm -f /etc/nginx/sites-enabled/default
   sudo nginx -t
   sudo systemctl reload nginx
   ```
