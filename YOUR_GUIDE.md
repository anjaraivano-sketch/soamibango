# 🎯 Votre Guide Complet - Hostinger Sans VPS

## Votre Situation

✓ Vous avez un compte Hostinger classique (pas VPS)
✓ Vous avez un domaine `soamibango.com`
✓ Vous voulez déployer React + Node.js facilement

**Bonne nouvelle:** C'est la configuration la plus facile! 🎉

---

## Ce Qu'Il Faut Faire (Dans cet Ordre)

### 1. Lire (5 minutes)

Lisez **HOSTINGER_NO_VPS.md** - c'est fait pour vous!

C'est un guide étape par étape sans termes techniques complexes.

### 2. Créer Email Hostinger (5 minutes)

Dans **Hostinger Panel**:
- Aller à: **Emails**
- Créer: `contact@soamibango.com`
- Définir: Un mot de passe fort
- Noter: Les infos SMTP affichées

### 3. Créer Node.js App (5 minutes)

Dans **Hostinger Panel**:
- Aller à: **Applications → Node.js App**
- Cliquer: **Create Application**
- Remplir les infos demandées
- Connecter votre repo GitHub

### 4. Configurer Variables (3 minutes)

Dans **Hostinger Panel**:
- Aller à: **Applications → soamibango-api**
- Aller à: **Environment Variables**
- Ajouter les variables SMTP (voir HOSTINGER_NO_VPS.md)

### 5. Attendre & Tester (5 minutes)

Hostinger déploie automatiquement.

Puis testez:
```
https://soamibango.com/api/health
```

Doit afficher: `{"status":"OK"}`

**C'est tout!** 🎉

---

## Variables à Ajouter dans Hostinger

Copier/coller exactement dans **Hostinger Panel → Applications → Environment Variables**:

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

**⚠️ Important:** Remplacer `VOTRE_PASSWORD` par votre vrai mot de passe Hostinger.

---

## Si Ça ne Marche Pas

### Problème: API répond 502

**Cause:** La Node.js App ne démarre pas.

**Solution:**
1. Aller à **Hostinger Panel → Applications → soamibango-api**
2. Cliquer **Logs**
3. Chercher les erreurs rouges
4. Vérifier les variables d'env sont correctes
5. Cliquer **Restart** (si bouton visible)

### Problème: Formulaire dit "Erreur lors de l'envoi"

**Cause:** SMTP mal configuré.

**Solution:**
1. Vérifier que email `contact@soamibango.com` existe dans Hostinger
2. Vérifier le mot de passe dans les variables
3. Vérifier que `SMTP_PORT=465`
4. Vérifier que `SMTP_SECURE=true`

### Problème: Aucune réponse

**Cause:** Peut être plusieurs choses.

**Solution:**
1. Attendre 5-10 minutes (Hostinger déploie lentement parfois)
2. Rafraîchir la page
3. Vérifier dans **Hostinger Panel** que l'app est `Running`
4. Contacter Hostinger Support si rien ne marche

---

## 📚 Fichiers pour Vous

Ces fichiers sont dans votre projet:

| Fichier | À Lire Si... |
|---------|-------------|
| **HOSTINGER_NO_VPS.md** | Vous commencez - LISEZ CECI D'ABORD |
| HOSTINGER_SMTP.md | Problèmes avec email |
| FIX_CONTACT_FORM.md | Formulaire ne marche pas |
| HOSTINGER_README.md | Vous voulez plus de détails |

---

## Résumé des Étapes

```
1. Lire: HOSTINGER_NO_VPS.md (5 min)
   ↓
2. Créer email dans Hostinger (5 min)
   ↓
3. Créer Node.js App (5 min)
   ↓
4. Ajouter variables d'env (3 min)
   ↓
5. Attendre le déploiement (5-10 min)
   ↓
6. Tester l'API (/api/health)
   ↓
7. Tester le formulaire
   ↓
8. C'EST FINI! 🎉
```

**Temps total: ~30 minutes**

---

## Test Final

Quand tout est prêt:

1. Aller à: `https://soamibango.com`
2. Cliquer sur: **Contact**
3. Remplir le formulaire
4. Cliquer: **Envoyer**
5. Vérifier que vous recevez l'email

Si vous recevez l'email → **Succès!** 🎉

Si pas d'email → Consulter `HOSTINGER_SMTP.md`

---

## Support

Si vous êtes bloqué:

1. **Email ne marche pas?**
   → Lire: `HOSTINGER_SMTP.md`

2. **API ne répond pas?**
   → Voir les Logs dans Hostinger Panel

3. **Formulaire ne marche pas?**
   → Lire: `FIX_CONTACT_FORM.md`

4. **Rien ne marche?**
   → Contacter Hostinger Support
   - Chat: Hostinger Panel
   - Email: support@hostinger.com

---

## ⏭️ Prochaines Étapes

### Immédiatement

1. Lire: `HOSTINGER_NO_VPS.md`
2. Créer email dans Hostinger
3. Créer Node.js App

### Après Déploiement

1. Tester le site
2. Tester le formulaire
3. Montrer aux amis! 👍

### Plus Tard

1. Ajouter plus de contenu
2. Améliorer le design
3. Ajouter analytics

---

## 🎉 C'est Vraiment Simple!

Avec Hostinger sans VPS, c'est très facile:

- ✓ Pas besoin de SSH
- ✓ Pas besoin d'installers choses
- ✓ Déploiement automatique avec Git
- ✓ Hostinger gère tout

**Vous allez réussir!** 💪

---

**MAINTENANT: Lire HOSTINGER_NO_VPS.md** 👈

Après, vous saurez exactement quoi faire!

---

*Hostinger - Sans VPS - Guide Simplifié*
*5 février 2026*
