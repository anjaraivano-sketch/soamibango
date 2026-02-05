# ✅ Checklist de Déploiement - Hostinger Sans VPS

## AVANT DE COMMENCER

- [ ] Vous avez un compte Hostinger (pas VPS)
- [ ] Vous avez un domaine `soamibango.com`
- [ ] Vous avez un repo GitHub avec le code
- [ ] Vous avez accès à Hostinger Panel

---

## ÉTAPE 1: CRÉER EMAIL HOSTINGER

**Dans Hostinger Panel:**

- [ ] Aller à **Emails**
- [ ] Cliquer **Créer une adresse email**
- [ ] Email: `contact@soamibango.com`
- [ ] Mot de passe: [définir un fort]
- [ ] Créer l'email
- [ ] **Copier les infos SMTP affichées:**
  - [ ] SMTP_HOST: `smtp.hostinger.com`
  - [ ] SMTP_PORT: `465`
  - [ ] SMTP_SECURE: `true`
  - [ ] SMTP_USER: `contact@soamibango.com`
  - [ ] SMTP_PASS: [votre mot de passe]

---

## ÉTAPE 2: CRÉER NODE.JS APP

**Dans Hostinger Panel:**

- [ ] Aller à **Applications**
- [ ] Cliquer **Node.js App**
- [ ] Cliquer **Create Application**
- [ ] Remplir les infos:
  - [ ] Application Name: `soamibango-api`
  - [ ] Node Version: `18` ou `20`
  - [ ] Domain: 
    - [ ] OU: `api.soamibango.com`
    - [ ] OU: `soamibango.com/api`
  - [ ] Git Repository: [votre URL GitHub]
  - [ ] Branch: `main`
- [ ] Cliquer **Create**
- [ ] Attendre le déploiement (2-5 minutes)

---

## ÉTAPE 3: CONFIGURER VARIABLES D'ENV

**Dans Hostinger Panel:**

- [ ] Aller à **Applications → soamibango-api**
- [ ] Aller à **Environment Variables**
- [ ] Ajouter ces variables:

```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@soamibango.com
SMTP_PASS=VOTRE_PASSWORD
EMAIL_TO=contact@soamibango.com
PORT=3000
CORS_ORIGIN=https://soamibango.com,https://www.soamibango.com
NODE_ENV=production
```

- [ ] Remplacer `VOTRE_PASSWORD` par votre mot de passe Hostinger
- [ ] Sauvegarder les variables
- [ ] L'app redémarre automatiquement

---

## ÉTAPE 4: VÉRIFIER LE DÉPLOIEMENT

**Tester l'API:**

- [ ] Ouvrir: `https://soamibango.com/api/health`
- [ ] Doit afficher: `{"status":"OK"}`
- [ ] Si erreur, voir les Logs dans Hostinger Panel

---

## ÉTAPE 5: TESTER LE FORMULAIRE

**Dans votre navigateur:**

- [ ] Aller à: `https://soamibango.com/contact`
- [ ] Remplir le formulaire de test:
  - [ ] Nom: `Test`
  - [ ] Email: `votreemail@gmail.com`
  - [ ] Message: `Message de test`
- [ ] Cliquer **Envoyer**
- [ ] Vérifier que vous recevez l'email

---

## TROUBLESHOOTING RAPIDE

### ❌ API répond 502

- [ ] Vérifier que l'app est `Running` dans Hostinger Panel
- [ ] Vérifier les **Logs** pour voir l'erreur
- [ ] Vérifier les **Environment Variables** sont correctes
- [ ] Cliquer **Restart** (si option visible)

### ❌ Formulaire dit "Erreur"

- [ ] Vérifier email `contact@soamibango.com` existe
- [ ] Vérifier `SMTP_PORT=465`
- [ ] Vérifier `SMTP_SECURE=true`
- [ ] Vérifier mot de passe dans `SMTP_PASS`

### ❌ Rien ne marche

- [ ] Attendre 10 minutes (déploiement peut être lent)
- [ ] Rafraîchir la page (Ctrl+Maj+R)
- [ ] Contacter Hostinger Support

---

## ✅ VOUS AVEZ TERMINÉ QUAND:

- ✅ API répond sur `/api/health`
- ✅ Formulaire s'envoie sans erreur
- ✅ Vous recevez les emails de contact
- ✅ Le site est accessible en HTTPS

---

## 📞 CONTACTS

**Hostinger Support:**
- Chat: Via Hostinger Panel
- Email: support@hostinger.com
- Téléphone: Voir Hostinger Panel

---

## 📖 FICHIERS UTILES

| Fichier | Pour... |
|---------|---------|
| YOUR_GUIDE.md | Vue d'ensemble (lisez d'abord!) |
| HOSTINGER_NO_VPS.md | Instructions détaillées |
| HOSTINGER_SMTP.md | Problèmes email |
| FIX_CONTACT_FORM.md | Problèmes formulaire |

---

## ⏰ TEMPS ESTIMÉ

- Créer email: 5 min
- Créer Node.js App: 5 min
- Ajouter variables: 3 min
- Déploiement Hostinger: 5-10 min
- Tests: 5 min

**Total: ~25-30 minutes**

---

**Bonne chance! Vous allez réussir! 💪**

*Checklist - Hostinger Sans VPS*
