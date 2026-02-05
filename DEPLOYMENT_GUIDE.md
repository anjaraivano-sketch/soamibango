# Guide de Déploiement - Soamibango

## 📋 Vue d'ensemble

Ce guide explique comment déployer le site Soamibango en production. Le site est construit avec:
- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js (pour le formulaire de contact)
- **Styles**: Tailwind CSS + Radix UI

## 🔧 Préparation pour la Production

### 1. Vérifications Finales

```bash
# Exécuter les tests
npm test

# Vérifier le linting
npm lint

# Construire le projet
npm run build

# Prévisualiser la production localement
npm run preview
```

Tous les tests doivent passer et il ne doit y avoir aucune erreur.

### 2. Variables d'Environnement

#### Frontend
Aucune variable d'environnement critique pour le frontend.

#### Backend (Serveur de Contact)
Créer un fichier `.env` dans le dossier `server/`:

```bash
cp server/.env.example server/.env
# Puis éditer server/.env avec vos vraies valeurs
```

**Variables essentielles:**
- `EMAIL_USER` - Votre adresse email de départ
- `EMAIL_PASSWORD` - Mot de passe ou App Password
- `EMAIL_FROM` - Adresse d'expédition des emails
- `EMAIL_TO` - Adresse destinataire des messages de contact

## 🚀 Déploiement

### Option 1: Déploiement Manuel (VPS/Serveur Dédié)

#### A. Copier les fichiers

```bash
# Sur votre serveur
mkdir -p /var/www/soamibango
cd /var/www/soamibango

# Depuis votre machine locale
scp -r dist/ user@your-server.com:/var/www/soamibango/
scp -r server/ user@your-server.com:/var/www/soamibango/
```

#### B. Configurer Nginx

```bash
# Copier la configuration exemple
sudo cp nginx.conf.example /etc/nginx/sites-available/soamibango

# Éditer la configuration
sudo nano /etc/nginx/sites-available/soamibango
# - Remplacer soamibango.com par votre domaine
# - Configurer les chemins SSL
# - Configurer les adresses IP du serveur backend

# Activer la configuration
sudo ln -s /etc/nginx/sites-available/soamibango /etc/nginx/sites-enabled/

# Tester la configuration
sudo nginx -t

# Redémarrer Nginx
sudo systemctl restart nginx
```

#### C. Configurer le serveur de contact

```bash
cd /var/www/soamibango/server

# Installer les dépendances
npm install

# Copier et configurer les variables d'environnement
cp .env.example .env
nano .env  # Éditer avec vos vraies valeurs

# Configurer le service systemd
sudo tee /etc/systemd/system/soamibango-server.service > /dev/null <<EOF
[Unit]
Description=Soamibango Contact Server
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/soamibango/server
ExecStart=/usr/bin/node contact-server.cjs
Restart=on-failure
RestartSec=10
Environment="NODE_ENV=production"

[Install]
WantedBy=multi-user.target
EOF

# Démarrer le service
sudo systemctl daemon-reload
sudo systemctl enable soamibango-server
sudo systemctl start soamibango-server
```

#### D. Configurer HTTPS

```bash
# Avec Certbot (Let's Encrypt)
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d soamibango.com -d www.soamibango.com

# Mettre à jour la configuration Nginx avec les chemins SSL
sudo nano /etc/nginx/sites-available/soamibango
# Remplacer les chemins SSL par les vrais chemins

# Recharger Nginx
sudo systemctl reload nginx
```

### Option 2: Déploiement sur Vercel (Recommandé)

Vercel offre un déploiement facile avec preview automatique.

#### A. Créer un compte Vercel

1. Aller à [vercel.com](https://vercel.com)
2. S'inscrire ou se connecter
3. Importer le projet GitHub

#### B. Configurer le projet

1. Dans les paramètres du projet Vercel:
   - Environment: `Production`
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

2. Ajouter les variables d'environnement (si nécessaire)

#### C. Déployer

```bash
# Vercel détecte automatiquement les push sur la branche main
git push origin main
```

### Option 3: Déploiement sur Netlify

#### A. Connecter Netlify

1. Aller à [netlify.com](https://netlify.com)
2. Connecter votre repository GitHub
3. Configurer:
   - Build command: `npm run build`
   - Publish directory: `dist`

#### B. Configurer les redirections

Créer `public/_redirects`:
```
/* /index.html 200
```

Ou utiliser `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 📧 Serveur de Contact

### Tester localement

```bash
cd server
npm install
npm start
```

Le serveur écoute sur `http://localhost:3000`

### Endpoints disponibles

**POST /send-email**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Sujet du message",
  "message": "Contenu du message"
}
```

### Dépannage

- ❌ Emails non envoyés: Vérifier les credentials email dans `.env`
- ❌ CORS errors: Vérifier `CORS_ORIGIN` dans `.env`
- ❌ 502 Bad Gateway: Vérifier que le serveur backend est en cours d'exécution

## 📊 Monitoring

### Sur Vercel
- Dashboard automatique avec performances
- Logs automatiques
- Analytics gratuite

### Sur votre VPS
```bash
# Vérifier le statut du service
systemctl status soamibango-server

# Voir les logs
journalctl -u soamibango-server -f

# Vérifier les logs Nginx
tail -f /var/log/nginx/soamibango_error.log
tail -f /var/log/nginx/soamibango_access.log
```

## 🔒 Sécurité

- ✅ HTTPS activé (Let's Encrypt)
- ✅ Headers de sécurité configurés
- ✅ CSP (Content Security Policy) activée
- ✅ CORS configuré
- ✅ Rate limiting sur le formulaire
- ✅ Validation des inputs

## 📈 Performance

Bundle sizes après optimisation:
- `vendor.js`: 21 KB (React)
- `radix.js`: 204 KB (Composants UI)
- `index.js`: 440 KB (Code applicatif)
- `index.css`: 74 KB (Styles)

**Total gzippé**: ~213 KB

## 🆘 Support

Pour toute question ou problème:
1. Vérifier les logs de votre serveur
2. Consulter la documentation de [Vite](https://vitejs.dev)
3. Vérifier la documentation de [Radix UI](https://www.radix-ui.com)

---

**Dernière mise à jour**: 5 février 2026
