#!/bin/bash

# Script de déploiement Soamibango sur Hostinger
# Usage: ./deploy-hostinger.sh

set -e

echo "🚀 Déploiement Soamibango sur Hostinger"
echo "========================================"

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Configuration
REMOTE_USER=""
REMOTE_HOST=""
REMOTE_PATH="/var/www/soamibango"
GIT_REPO=""

# Fonction pour lire les entrées
read_config() {
    echo ""
    echo "Configuration de déploiement:"
    read -p "Utilisateur SSH (ex: user): " REMOTE_USER
    read -p "Hôte Hostinger (ex: 123.456.789.000): " REMOTE_HOST
    read -p "Chemin distant (par défaut $REMOTE_PATH): " input_path
    REMOTE_PATH="${input_path:-$REMOTE_PATH}"
    read -p "URL du repo Git (ex: https://github.com/...): " GIT_REPO
}

# Étape 1: Build le projet
echo -e "\n${YELLOW}1. Build du projet...${NC}"
npm run build
echo -e "${GREEN}✓ Build réussi${NC}"

# Étape 2: Vérifications
echo -e "\n${YELLOW}2. Vérifications...${NC}"
if [ ! -d "dist" ]; then
    echo -e "${RED}✗ Dossier dist n'existe pas${NC}"
    exit 1
fi
if [ ! -f "server/contact-server.cjs" ]; then
    echo -e "${RED}✗ Serveur de contact introuvable${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Tous les fichiers présents${NC}"

# Étape 3: Config
read_config

# Étape 4: Envoyer les fichiers
echo -e "\n${YELLOW}3. Envoi des fichiers vers Hostinger...${NC}"

SSH_CMD="ssh ${REMOTE_USER}@${REMOTE_HOST}"

# Créer le dossier s'il n'existe pas
$SSH_CMD "mkdir -p $REMOTE_PATH"

# Envoyer le projet
echo "Envoi du frontend (dist/)..."
rsync -avz --delete dist/ ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}/dist/

echo "Envoi du serveur..."
rsync -avz server/ ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}/server/ \
    --exclude node_modules \
    --exclude ".env"

echo "Envoi de la config..."
rsync -avz package.json ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}/

echo -e "${GREEN}✓ Fichiers envoyés${NC}"

# Étape 5: Installer les dépendances
echo -e "\n${YELLOW}4. Installation des dépendances...${NC}"
$SSH_CMD "cd $REMOTE_PATH/server && npm install --production"
echo -e "${GREEN}✓ Dépendances installées${NC}"

# Étape 6: Redémarrer le serveur
echo -e "\n${YELLOW}5. Redémarrage du serveur...${NC}"
$SSH_CMD "pm2 restart soamibango-api || pm2 start ecosystem.config.js"
echo -e "${GREEN}✓ Serveur redémarré${NC}"

# Étape 7: Configurer Nginx (si VPS)
echo -e "\n${YELLOW}6. Vérification Nginx...${NC}"
$SSH_CMD "sudo nginx -t" && echo -e "${GREEN}✓ Nginx OK${NC}" || echo -e "${YELLOW}⚠ Vérifiez la config Nginx${NC}"

# Étape 8: Test
echo -e "\n${YELLOW}7. Test...${NC}"
$SSH_CMD "curl -s https://soamibango.com/api/health | grep -q 'OK' && echo -e '${GREEN}✓ API fonctionnelle${NC}' || echo -e '${RED}✗ API non accessible${NC}'"

echo -e "\n${GREEN}================================================${NC}"
echo -e "${GREEN}✓ Déploiement terminé!${NC}"
echo -e "${GREEN}================================================${NC}"

echo ""
echo "Prochaines étapes:"
echo "1. Vérifier le site: https://soamibango.com"
echo "2. Tester le formulaire"
echo "3. Vérifier les logs: $SSH_CMD 'pm2 logs soamibango-api'"
echo "4. En cas de problème: $SSH_CMD 'pm2 restart soamibango-api'"
