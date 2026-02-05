# 🚀 Déploiement Soamibango sur Hostinger

## Configuration pour Hostinger

Hostinger offre plusieurs options pour héberger votre site React + Node.js. Voici les meilleures solutions:

### Option A: Hébergement Premium + Node.js App (Recommandé)

**Avantages:**
- Gestion facile via Hostinger Panel
- Support email/SMTP fourni
- Auto-SSL gratuit
- Performance optimisée

**Étapes:**

#### 1. Créer une Node.js App dans Hostinger

1. Aller à **Hostinger hPanel → Applications → Node.js App**
2. Cliquer sur **Create Application**
3. Configurer:
   - **Application Name**: `soamibango-api`
   - **Node version**: `18.x` ou `20.x`
   - **Domain**: `api.soamibango.com` ou `soamibango.com/api`
   - **Port**: `3000` (Hostinger gère les proxies automatiquement)

#### 2. Déployer le Code

```bash
# Sur votre machine locale
cd server
npm install

# Créer un package.json à la racine si absent
npm init -y

# Envoyer le code par Git ou FTP
git clone https://github.com/votre-repo.git soamibango-api
cd soamibango-api/server
npm install
```

#### 3. Configurer les Variables d'Environnement

Dans **Hostinger Panel → Applications → soamibango-api → Environment Variables**:

```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=votre-email@soamibango.com
SMTP_PASS=votre-password-hostinger

PORT=3000
CORS_ORIGIN=https://soamibango.com,https://www.soamibango.com
EMAIL_TO=contact@soamibango.com
NODE_ENV=production
```

#### 4. Configurer le Frontend

Mettre à jour **`.env.production`**:

```
VITE_API_URL=https://soamibango.com/api
```

Si vous avez un sous-domaine API:
```
VITE_API_URL=https://api.soamibango.com
```

---

### Option B: Hébergement Partagé + Serveur Externe

Si votre plan Hostinger ne supporte pas Node.js:

#### 1. Frontend sur Hostinger

```bash
# Build le projet
npm run build

# Déployer dist/ via FTP dans public_html/
# Ou via Git si disponible sur Hostinger
```

#### 2. Serveur Node.js sur Heroku (gratuit)

```bash
# Créer un compte Heroku
# Connecter votre repo
git push heroku main

# Variables sur Heroku
heroku config:set SMTP_HOST=smtp.hostinger.com
heroku config:set SMTP_PORT=465
# etc...
```

Puis mettre `.env.production`:
```
VITE_API_URL=https://your-app-name.herokuapp.com
```

---

### Option C: VPS Hostinger (Plus de contrôle)

Si vous avez un VPS Hostinger:

#### 1. Se connecter au VPS

```bash
ssh root@votre-ip-vps
```

#### 2. Installer Node.js et npm

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs npm
```

#### 3. Cloner le projet

```bash
cd /var/www
git clone https://github.com/votre-repo.git soamibango
cd soamibango
npm install
```

#### 4. Configurer le Serveur de Contact

```bash
cd server
npm install
cp .env.example .env
nano .env  # Remplir avec vos valeurs
```

**Variables pour Hostinger Email:**
```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=votre-email@soamibango.com
SMTP_PASS=votre-app-password
EMAIL_TO=contact@soamibango.com
```

#### 5. Configurer PM2 (Process Manager)

```bash
# Installer PM2 globalement
sudo npm install -g pm2

# Créer ecosystem.config.js
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'soamibango-api',
    script: './server/contact-server.cjs',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};
EOF

# Démarrer avec PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### 6. Configurer Nginx

```bash
sudo nano /etc/nginx/sites-available/soamibango
```

```nginx
server {
    listen 80;
    server_name soamibango.com www.soamibango.com;
    
    # Redirection HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name soamibango.com www.soamibango.com;

    # SSL (généré par Hostinger ou Let's Encrypt)
    ssl_certificate /etc/ssl/certs/soamibango.crt;
    ssl_certificate_key /etc/ssl/private/soamibango.key;

    # Frontend - React Build
    root /var/www/soamibango/dist;
    index index.html;

    # Assets cachés long terme
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API Proxy vers Node.js
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Activer:
```bash
sudo ln -s /etc/nginx/sites-available/soamibango /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 7. Déployer le Frontend

```bash
cd /var/www/soamibango
npm run build
# Le dist/ sera servi par Nginx
```

#### 8. SSL (Let's Encrypt)

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot certonly --nginx -d soamibango.com -d www.soamibango.com
```

---

## Configuration `.env.production` pour Hostinger

```
# API endpoint (adapter selon votre config)
VITE_API_URL=https://soamibango.com/api
```

## Test de Déploiement

Après le déploiement:

```bash
# Tester l'API
curl https://soamibango.com/api/health

# Doit retourner: {"status":"OK"}

# Tester l'envoi d'email
curl -X POST https://soamibango.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "message": "Message de test"
  }'
```

## Configuration SMTP Hostinger

**Pour utiliser l'email Hostinger:**

1. Créer une adresse email dans **Hostinger Panel → Emails**
   - Ex: `contact@soamibango.com`

2. Utiliser ces paramètres:
```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@soamibango.com
SMTP_PASS=votre-password

# OU avec authentification:
SMTP_AUTH_METHOD=login
```

3. Tester la connexion:
```bash
telnet smtp.hostinger.com 465
```

## Monitoring & Logs

### Option A - Node.js App Hostinger
Logs dans **Hostinger Panel → Applications → soamibango-api → Logs**

### Option B - VPS avec PM2
```bash
# Voir les logs en temps réel
pm2 logs soamibango-api

# Voir le status
pm2 status

# Redémarrer si besoin
pm2 restart soamibango-api
```

### Nginx Logs
```bash
# Accès
tail -f /var/log/nginx/soamibango_access.log

# Erreurs
tail -f /var/log/nginx/soamibango_error.log
```

## Troubleshooting Hostinger

### SMTP Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:465
```
- Vérifier que SMTP_HOST=smtp.hostinger.com (pas localhost)
- Vérifier port 465 pour SSL ou 587 pour TLS

### API Returns 502 Bad Gateway
- Vérifier que Node.js App est en cours d'exécution
- Vérifier les logs de l'app dans Hostinger Panel
- Redémarrer l'application

### Domain Not Resolving
- Attendre la propagation DNS (24h max)
- Vérifier nameservers pointent vers Hostinger
- Vérifier les DNS records dans Hostinger Panel

---

## Checklist Final

- [ ] Domain pointe vers Hostinger
- [ ] Node.js App configurée avec les bonnes variables
- [ ] SMTP_HOST correctement configuré
- [ ] Frontend construit et déployé
- [ ] API répond sur /api/health
- [ ] Formulaire de contact fonctionnel
- [ ] SSL/HTTPS activé
- [ ] Logs monitorés

---

**Status: Prêt pour le déploiement sur Hostinger!**

*Dernière mise à jour: 5 février 2026*
