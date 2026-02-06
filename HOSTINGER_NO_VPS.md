t# Soamibango sur Hostinger - Sans VPS

## Votre Situation

Vous avez un compte **Hostinger classique** (pas VPS).

C'est **PARFAIT** ! Vous utilisez **Option A - Node.js App**, qui est la plus facile!

---

## ⚡ Déploiement en 5 Étapes

### Étape 1: Préparation Locale (2 min)

```bash
# Sur votre machine, buildez le projet
npm run build

# Committez et poussez
git add .
git commit -m "Prêt pour Hostinger"
git push origin main
```

### Étape 2: Créer une Adresse Email dans Hostinger (2 min)

**Hostinger Panel → Emails**

1. Créer une adresse: `contact@soamibango.com`
2. Définir un mot de passe fort
3. **Noter les infos SMTP affichées:**
   - SMTP_HOST: `smtp.hostinger.com`
   - SMTP_PORT: `465`
   - SMTP_SECURE: `true`
   - SMTP_USER: `contact@soamibango.com`
   - SMTP_PASS: `[votre-password]`

### Étape 3: Créer une Node.js App (3 min)

**Hostinger Panel → Applications → Node.js App**

1. Cliquer **"Create Application"**
2. Remplir:
   - **Application Name**: `soamibango-api`
   - **Node Version**: `18` ou `20`
   - **Domain**: 
     - `api.soamibango.com` (si vous avez un sous-domaine)
     - OU `soamibango.com/api` (sur votre domaine principal)
   - **Git Repository**: Votre URL GitHub
   - **Branch**: `main`

3. Hostinger clone automatiquement votre repo et build

### Étape 4: Configurer les Variables d'Environnement (2 min)

**Hostinger Panel → Applications → soamibango-api → Environment Variables**

Ajouter:

```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@soamibango.com
SMTP_PASS=votre-password-hostinger
PORT=3000
CORS_ORIGIN=https://soamibango.com,https://www.soamibango.com
EMAIL_TO=contact@soamibango.com
NODE_ENV=production
```

### Étape 5: Vérifier le Déploiement (1 min)

Attendre que Hostinger finisse le déploiement (~2-5 min).

Tester:
```bash
# Doit répondre avec {"status":"OK"}
curl https://soamibango.com/api/health

# Ou tester via votre navigateur
# https://soamibango.com/api/health
```

---

## ✅ C'est Terminé!

Votre site est maintenant en production:

- ✓ Frontend React: `https://soamibango.com`
- ✓ API Node.js: `https://soamibango.com/api`
- ✓ Formulaire: Fonctionnel
- ✓ Emails: Fonctionnels

---

## 🧪 Tester le Formulaire

1. Aller à: `https://soamibango.com/contact`
2. Remplir le formulaire
3. Envoyer

Si ça marche, vous êtes **TERMINÉ** ! 🎉

---

## 🐛 Si Quelque Chose ne Marche Pas

### "L'API répond 502"

Dans **Hostinger Panel → Applications → soamibango-api → Logs**:

Voir s'il y a une erreur de build ou démarrage.

**Solutions:**
- Vérifier que `server/contact-server.cjs` existe
- Vérifier les variables d'env sont correctes
- Redémarrer l'app (bouton dans Hostinger Panel)

### "Le formulaire dit 'Erreur lors de l'envoi'"

Dans **Hostinger Panel → Applications → soamibango-api → Logs**:

Chercher "SMTP" ou "Email".

**Solutions:**
- Vérifier SMTP_HOST = `smtp.hostinger.com`
- Vérifier SMTP_PORT = `465`
- Vérifier SMTP_USER = adresse email complète (contact@soamibango.com)
- Vérifier SMTP_PASS = mot de passe correct

### "Erreur: connectEREFUSED"

C'est souvent une erreur de configuration SMTP.

Vérifier dans **Hostinger Panel**:
1. Email existe et est activé
2. Les credentials SMTP sont corrects dans l'app

### "Rien ne marche"

Contacter **Hostinger Support**:
- Chat: Via Hostinger Panel
- Email: support@hostinger.com
- Dites-leur: "J'ai créé une Node.js App et elle ne démarre pas"

---

## 📝 Variables d'Environnement à Configurer

Copier/coller dans **Hostinger Panel → Applications → soamibango-api → Environment Variables**:

```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@soamibango.com
SMTP_PASS=VOTRE_PASSWORD_HOSTINGER
EMAIL_TO=contact@soamibango.com
PORT=3000
CORS_ORIGIN=https://soamibango.com,https://www.soamibango.com
NODE_ENV=production
```

**Important:** Remplacer `VOTRE_PASSWORD_HOSTINGER` par votre vrai mot de passe.

---

## 📋 Checklist

- [ ] Email créé dans Hostinger (`contact@soamibango.com`)
- [ ] Node.js App créée dans Hostinger Panel
- [ ] Variables d'env ajoutées
- [ ] App déploiée et démarrée
- [ ] API répond: `curl /api/health`
- [ ] Formulaire testé
- [ ] Emails reçus

---

## 🔄 Mises à Jour Futures

Pour mettre à jour votre site:

```bash
# Sur votre machine
npm run build
git add .
git commit -m "Update message"
git push origin main
```

Hostinger détecte automatiquement le push et redéploie! ✨

---

## 🆘 Questions?

Consulter:
- `HOSTINGER_SMTP.md` - Configuration email en détail
- `FIX_CONTACT_FORM.md` - Problèmes avec le formulaire
- Support Hostinger - Pour problèmes d'infrastructure

---

**C'est tout! Votre site est prêt! 🚀**

*Hostinger - Option A - Sans VPS*
