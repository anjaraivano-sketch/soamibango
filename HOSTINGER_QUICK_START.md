# Soamibango sur Hostinger - Quick Start

## ⚡ Déploiement Rapide (5 minutes)

### Prérequis
- Compte Hostinger avec accès SSH
- Node.js 18+ sur le serveur Hostinger
- Git installé sur le serveur

### Étape 1: Préparer le Code Localement

```bash
# Bâtir le projet
npm run build

# Commit et push
git add .
git commit -m "Prêt pour Hostinger"
git push origin main
```

### Étape 2: Sur le Serveur Hostinger (SSH)

```bash
# Se connecter
ssh user@hostinger-ip

# Créer le dossier du projet
mkdir -p /var/www/soamibango
cd /var/www/soamibango

# Cloner le repo
git clone https://github.com/votre-repo.git .

# Installer les dépendances
npm install
cd server && npm install --production && cd ..

# Créer le fichier .env
cp server/.env.example server/.env
nano server/.env

# Remplir avec vos infos:
# SMTP_HOST=smtp.hostinger.com
# SMTP_PORT=465
# SMTP_SECURE=true
# SMTP_USER=contact@soamibango.com
# SMTP_PASS=votre-password
# etc...
```

### Étape 3: Configurer PM2

```bash
# Installer PM2 globalement
sudo npm install -g pm2

# Démarrer le serveur
pm2 start ecosystem.config.js --env production

# Sauvegarder
pm2 save
pm2 startup
```

### Étape 4: Configurer Nginx

```bash
# Créer la config
sudo nano /etc/nginx/sites-available/soamibango
```

Copier la config depuis [HOSTINGER_DEPLOYMENT.md](HOSTINGER_DEPLOYMENT.md) - section VPS Hostinger.

```bash
# Activer
sudo ln -s /etc/nginx/sites-available/soamibango /etc/nginx/sites-enabled/

# Tester
sudo nginx -t

# Redémarrer
sudo systemctl restart nginx
```

### Étape 5: SSL (Let's Encrypt)

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot certonly --nginx -d soamibango.com -d www.soamibango.com
```

### Étape 6: Test

```bash
# Vérifier que l'API répond
curl https://soamibango.com/api/health

# Vérifier les logs
pm2 logs soamibango-api

# Vérifier le site
curl https://soamibango.com
```

---

## 📋 Checklist

- [ ] Code prêt et pushé
- [ ] SSH connecté à Hostinger
- [ ] Dossier /var/www/soamibango créé
- [ ] Repo cloné et npm install fait
- [ ] .env rempli avec SMTP Hostinger
- [ ] PM2 configuré et running
- [ ] Nginx configuré et reloadé
- [ ] SSL Let's Encrypt configuré
- [ ] API répond sur /api/health
- [ ] Site accessible via https
- [ ] Formulaire de contact marche

---

## 🐛 Troubleshooting

### API ne répond pas (502 Bad Gateway)
```bash
# Vérifier le status
pm2 status

# Voir les logs
pm2 logs soamibango-api

# Redémarrer
pm2 restart soamibango-api
```

### Emails ne s'envoient pas
```bash
# Vérifier les logs
pm2 logs soamibango-api | grep -i smtp

# Tester la connexion SMTP
telnet smtp.hostinger.com 465

# Vérifier .env
cat server/.env | grep SMTP
```

### Nginx erreur
```bash
# Tester la config
sudo nginx -t

# Voir les erreurs
sudo tail -f /var/log/nginx/error.log
```

### SSL/HTTPS problème
```bash
# Vérifier les certificats
sudo ls -la /etc/letsencrypt/live/

# Renouveler si expiré
sudo certbot renew

# Tester le certificat
echo | openssl s_client -servername soamibango.com -connect soamibango.com:443 2>/dev/null | openssl x509 -noout -dates
```

---

## 📞 Support Hostinger

- **Email:** support@hostinger.com
- **Chat:** Via Hostinger Panel
- **Docs:** https://support.hostinger.com/

---

## 🔄 Mises à Jour Futures

Pour mettre à jour le site:

```bash
# Sur votre machine locale
git add .
git commit -m "Update message"
git push origin main

# Sur le serveur Hostinger
cd /var/www/soamibango
git pull origin main
npm run build
pm2 restart soamibango-api
```

---

**Prêt à déployer sur Hostinger!** 🚀

*Dernière mise à jour: 5 février 2026*
