# Commands utiles - Soamibango

## 🧪 Développement

```bash
# Démarrer le serveur de développement
npm run dev

# Build en mode développement
npm run build:dev

# Prévisualiser la build de production
npm run preview

# Lancer les tests
npm test

# Lancer les tests en mode watch
npm test:watch

# Vérifier le linting
npm run lint
```

## 🏗️ Production

```bash
# Build pour la production
npm run build

# Vérifier la santé du projet
bash health-check.sh

# Déployer en production (avec script)
bash deploy.sh production

# Déployer en staging (avec script)
bash deploy.sh staging
```

## 📧 Serveur de Contact

```bash
# Aller dans le dossier server
cd server

# Installer les dépendances
npm install

# Démarrer le serveur en développement
npm start

# Configurer les variables d'environnement
cp .env.example .env
nano .env  # Éditer avec vos valeurs
```

## 🔍 Debugging & Monitoring

```bash
# Voir les logs du serveur de contact
npm run dev --prefix server

# Vérifier les logs Nginx (VPS)
tail -f /var/log/nginx/soamibango_access.log
tail -f /var/log/nginx/soamibango_error.log

# Vérifier le status du service (VPS)
systemctl status soamibango-server
journalctl -u soamibango-server -f

# Tester la connexion au serveur
curl http://localhost:3000

# Tester l'envoi d'email
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "subject": "Test",
    "message": "Test message"
  }'
```

## 📦 Gestion des Dépendances

```bash
# Vérifier les dépendances outdated
npm outdated

# Vérifier les vulnerabilités
npm audit

# Fixer les vulnerabilités
npm audit fix

# Mettre à jour une dépendance spécifique
npm update package-name

# Ajouter une dépendance
npm install package-name

# Supprimer une dépendance
npm uninstall package-name
```

## 🐳 Docker (optionnel)

Si vous utilisez Docker:

```bash
# Créer l'image
docker build -t soamibango:latest .

# Lancer le container
docker run -p 80:8080 -p 3000:3000 soamibango:latest

# Voir les containers actifs
docker ps

# Voir les logs
docker logs container_id
```

## 📝 Git

```bash
# Voir l'état des fichiers
git status

# Ajouter les changements
git add .

# Commit les changements
git commit -m "Message du commit"

# Voir l'historique
git log --oneline

# Créer une branche
git checkout -b feature/feature-name

# Basculer de branche
git checkout main

# Fusionner une branche
git merge feature/feature-name

# Pousser vers le serveur
git push origin main
```

## 🧹 Nettoyage

```bash
# Nettoyer les fichiers temporaires
rm -rf node_modules dist

# Réinstaller les dépendances
npm install

# Reconstruire
npm run build

# Cache npm
npm cache clean --force
```

## 📊 Analyse & Optimisation

```bash
# Générer un rapport bundle
npm run build -- --profile

# Tester la performance (Lighthouse)
# Utiliser Chrome DevTools > Lighthouse

# Tester l'accessibilité (axe DevTools)
# Extension Chrome: axe DevTools
```

## 🚀 CI/CD (GitHub Actions)

Les workflows sont gérés automatiquement si vous utilisez Vercel/Netlify.

Pour un setup manual:

```bash
# Créer le dossier des workflows
mkdir -p .github/workflows

# Créer un workflow (voir templates en bas)
nano .github/workflows/deploy.yml
```

### Exemple de workflow GitHub Actions

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
      
      # Déployer (exemples)
      # - uses: amondnet/vercel-action@v25
      # - uses: nwtgck/actions-netlify@v2
```

---

**Besoin d'aide?** Consultez:
- `DEPLOYMENT_GUIDE.md` - Guide complet
- `DEPLOYMENT_CHECKLIST.md` - Checklist
- Documentation officielle: [Vite](https://vitejs.dev), [React](https://react.dev)

*Dernière mise à jour: 5 février 2026*
