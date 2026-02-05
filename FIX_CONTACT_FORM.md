# 🔧 Correction du Formulaire de Contact en Production

## Problème Identifié
L'URL de l'API est en hardcoded `http://localhost:3001`, ce qui ne fonctionne qu'en local. C'est pourquoi le formulaire de contact ne marche pas en production.

## ✅ Corrections Appliquées

### 1. Frontend (ContactPage.tsx)
- L'URL de l'API est maintenant dynamique
- Elle utilise `VITE_API_URL` depuis les variables d'environnement
- Fallback à `http://localhost:3001` pour le développement

```typescript
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const res = await fetch(`${apiUrl}/api/contact`, { ... });
```

### 2. Fichiers d'Environnement Créés

**`.env.production`** - Pour la production
```
VITE_API_URL=https://soamibango.com/api
```

**`.env.local`** - Pour le développement local
```
VITE_API_URL=http://localhost:3001
```

### 3. Serveur de Contact Amélioré
- Configuration CORS plus robuste (accepte maintenant les origins de production)
- Validation des données entrantes
- Endpoint `/api/health` pour tester la connexion
- Logs SMTP pour le débogage
- Meilleure gestion d'erreurs

## 🚀 Déploiement sur Vercel

### Étape 1: Configurer les Variables d'Environnement

Allez dans **Vercel Dashboard → Settings → Environment Variables** et ajoutez:

```
VITE_API_URL=https://api.soamibango.com
```

Ou si vous utilisez un sous-domaine pour l'API:
```
VITE_API_URL=https://soamibango.com/api
```

### Étape 2: Déployer le Serveur de Contact

**Option A - Même serveur Vercel (recommandé)**
```bash
# Ajouter un serverless function dans Vercel
# Créer: api/contact.js
# Et déployer le code du serveur en tant que Serverless Function
```

**Option B - Serveur Node.js Séparé**
```bash
# Sur votre VPS/serveur:
cd server
npm install
npm start
```

Puis configurez `VITE_API_URL` pour pointer vers ce serveur.

### Étape 3: Configurer les Variables du Serveur

Dans le serveur Node.js, créez `.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
PORT=3001
CORS_ORIGIN=https://soamibango.com,https://www.soamibango.com
```

## 🧪 Tester Localement

```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend  
cd server
npm install
npm start

# Testez à http://localhost:5173
```

## 📋 Checklist de Déploiement Production

- [ ] Variables d'environnement configurées dans Vercel
- [ ] Serveur de contact en cours d'exécution
- [ ] `VITE_API_URL` pointe vers le bon domaine
- [ ] Credentials SMTP configurés (utilisez Google App Passwords)
- [ ] CORS origin configuré correctement
- [ ] Tester le formulaire sur le site en production
- [ ] Vérifier les logs du serveur pour les erreurs

## ⚡ Troubleshooting

### "Erreur lors de l'envoi du message"

**Cause 1**: Mauvaise URL API
```bash
# Vérifier dans DevTools Network
# L'appel POST doit aller à: https://soamibango.com/api/contact
```

**Cause 2**: Serveur de contact pas en ligne
```bash
# Tester: curl https://soamibango.com/api/health
# Doit retourner: {"status":"OK"}
```

**Cause 3**: Credentials SMTP incorrects
```bash
# Vérifier les logs du serveur
# Pour Gmail: utiliser un "App Password", pas le mot de passe du compte
```

### CORS Error en Console

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution**: Vérifier que votre domaine est dans `CORS_ORIGIN` du serveur.

## 🔐 Sécurité - Gmail

Pour utiliser Gmail en production:
1. Activer l'authentification 2FA
2. Créer une "App Password"
3. Utiliser cette App Password dans `.env`

```
SMTP_USER=votre-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx  (16 caractères avec espaces)
```

[Guide Google App Passwords](https://support.google.com/accounts/answer/185833)

---

**Le formulaire devrait fonctionner après le redéploiement!**

*Dernière mise à jour: 5 février 2026*
