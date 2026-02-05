# SOAMIBANGO - Configuration Hostinger ✅

## Vos Fichiers de Déploiement

### Pour Hostinger:
| Fichier | Description |
|---------|-----------|
| `HOSTINGER_QUICK_START.md` | **LISEZ CECI D'ABORD** - Déploiement en 5 min |
| `HOSTINGER_DEPLOYMENT.md` | Guide complet avec 3 options |
| `HOSTINGER_SMTP.md` | Configuration SMTP Hostinger |
| `deploy-hostinger.sh` | Script de déploiement automatisé |
| `ecosystem.config.js` | Configuration PM2 pour VPS |

### Pour Correction du Formulaire:
| Fichier | Description |
|---------|-----------|
| `FIX_CONTACT_FORM.md` | Correction formulaire de contact |
| `.env.production` | Variables pour la production |
| `.env.local` | Variables pour le développement |

### Autres Ressources:
| Fichier | Description |
|---------|-----------|
| `READY_FOR_DEPLOYMENT.md` | Vue d'ensemble générale |
| `DEPLOYMENT_GUIDE.md` | Déploiement multi-plateforme |
| `COMMANDS.md` | Commandes utiles |

---

## Quelle Option Choisir?

### Option A - NODE.JS APP HOSTINGER ⭐ (Recommandé)
**Meilleure pour:** Plupart des utilisateurs

Avantages:
- Très facile (pas besoin SSH)
- Gestion via Hostinger Panel
- Support gratuit Hostinger
- Déploiement auto avec Git

Temps: 20 minutes

→ Consulter: `HOSTINGER_DEPLOYMENT.md` (section "Option A")

---

### Option B - HÉBERGEMENT PARTAGÉ + HEROKU
**Meilleure pour:** Plans partagés basiques

Avantages:
- Peut marcher avec n'importe quel plan Hostinger
- Heroku gratuit (avec limitations)

Inconvénients:
- Plus complexe à configurer
- Heroku gratuit étant fermé, considérer alternatives

Temps: 30 minutes

→ Consulter: `HOSTINGER_DEPLOYMENT.md` (section "Option B")

---

### Option C - VPS HOSTINGER
**Meilleure pour:** Contrôle complet + production

Avantages:
- Maximum de contrôle
- Performance optimale
- PM2 + Nginx
- Scalabilité

Inconvénients:
- Demande connaissance SSH/Linux
- Plus de maintenance

Temps: 1 heure (première fois)

→ Consulter: `HOSTINGER_DEPLOYMENT.md` (section "Option C") ou `HOSTINGER_QUICK_START.md`

---

## Configuration SMTP - Étapes

### 1. Dans Hostinger Panel

**Hostinger → Emails → Créer une Adresse Email**

Créer: `contact@soamibango.com`

Récupérer les infos SMTP affichées:
- Host: `smtp.hostinger.com`
- Port: `465` (SSL)
- User: `contact@soamibango.com`
- Pass: [votre mot de passe]

### 2. Dans votre `.env`

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@soamibango.com
SMTP_PASS=votre-mot-de-passe-hostinger
EMAIL_TO=contact@soamibango.com
```

→ Consulter: `HOSTINGER_SMTP.md` pour plus de détails

---

## Déploiement Étape par Étape

### Avant de Déployer

```bash
# Build le projet
npm run build

# Vérifier qu'il n'y a pas d'erreurs
npm run lint
npm test
```

### Déploiement

**Pour Option A (Node.js App Hostinger):**
1. Lire `HOSTINGER_DEPLOYMENT.md` - Section "Option A"
2. Créer une Node.js App dans Hostinger Panel
3. Configurer les variables d'environnement
4. Connecter votre repo Git

**Pour Option C (VPS):**
```bash
# Sur votre machine:
./deploy-hostinger.sh

# Ou manuellement:
# 1. SSH sur votre serveur
# 2. Suivre les étapes dans HOSTINGER_QUICK_START.md
```

---

## Tester Après Déploiement

```bash
# L'API doit répondre
curl https://soamibango.com/api/health
# Doit retourner: {"status":"OK"}

# Tester le formulaire de contact
curl -X POST https://soamibango.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "message": "Message test"
  }'
```

---

## Troubleshooting

| Problème | Solution |
|----------|----------|
| API répond 502 | Voir `HOSTINGER_QUICK_START.md` - Troubleshooting |
| Emails ne s'envoient pas | Voir `HOSTINGER_SMTP.md` |
| Formulaire retourne erreur | Voir `FIX_CONTACT_FORM.md` |
| Nginx erreur | Vérifier config dans `HOSTINGER_DEPLOYMENT.md` |

---

## Support & Ressources

- **Questions Hostinger:** support@hostinger.com
- **Guides:** Dans le dossier projet (`.md` files)
- **Logs:** `pm2 logs` (Option C VPS) ou Hostinger Panel (Option A)

---

## Checklist Final

- [ ] Choisi votre option (A, B, ou C)
- [ ] Consulté le guide correspondant
- [ ] Créé/récupéré credentials SMTP Hostinger
- [ ] Configuré les variables d'environnement
- [ ] Buildé le projet en local (`npm run build`)
- [ ] Déployé sur Hostinger
- [ ] Testé l'API (`/api/health`)
- [ ] Testé le formulaire de contact
- [ ] Site en HTTPS
- [ ] Monitoré les logs

---

**Prêt à déployer sur Hostinger! 🚀**

Pour plus d'informations, consultez les fichiers `.md` correspondants.

*Dernière mise à jour: 5 février 2026*
