# Configuration Hostinger SMTP

## Récupérer vos Credentials Hostinger

### 1. Dans Hostinger Panel

1. Aller à **Emails** (ou **Email Accounts**)
2. Créer une adresse email: `contact@soamibango.com`
3. Définir un mot de passe fort
4. Noter les informations SMTP affichées

Vous verrez quelque chose comme:
```
Incoming Mail Server: imap.hostinger.com (Port: 993)
Outgoing Mail Server (SMTP): smtp.hostinger.com (Port: 465)
Username: contact@soamibango.com
Password: [votre-mot-de-passe]
```

### 2. Configuration pour `.env`

```env
# Hostinger SMTP Configuration
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@soamibango.com
SMTP_PASS=your-strong-password-here
EMAIL_FROM=contact@soamibango.com
EMAIL_TO=contact@soamibango.com

# Ou si vous avez une adresse alternative:
EMAIL_TO=your-personal-email@gmail.com

# Node/Express
PORT=3000
NODE_ENV=production

# CORS - adapter selon votre domaine
CORS_ORIGIN=https://soamibango.com,https://www.soamibango.com
```

### 3. Configuration Alternative (Port 587)

Si port 465 ne marche pas, essayer:

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=contact@soamibango.com
SMTP_PASS=your-password
```

### 4. Test de Connexion

```bash
# Installer telnet si absent
npm install -g telnet

# Tester la connexion
telnet smtp.hostinger.com 465

# Si ça marche, vous verrez:
# Connected to smtp.hostinger.com
# Escape character is '^]'
# 220 ... Service ready
```

Appuyez sur `Ctrl+]` puis `quit` pour quitter.

## Troubleshooting SMTP Hostinger

### Error: Invalid credentials
```
Error: Invalid login or password
```
- Vérifier que SMTP_USER = votre adresse email complète (contact@soamibango.com)
- Vérifier le mot de passe (sensible à la casse!)
- S'assurer que l'email est activé dans Hostinger

### Error: Connection refused
```
Error: connect ECONNREFUSED
```
- Vérifier SMTP_HOST=smtp.hostinger.com (pas localhost)
- Vérifier le port (465 ou 587)
- Vérifier la connectivité réseau

### Error: Timeout
```
Error: ETIMEDOUT
```
- Votre serveur peut avoir des restrictions firewall
- Contactez support Hostinger pour activer SMTP outbound

## Alternative: Gmail App Password

Si Hostinger SMTP pose problème, utiliser Gmail:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
```

[Créer une App Password Gmail](https://support.google.com/accounts/answer/185833)

---

*Soamibango - Configuration SMTP*
