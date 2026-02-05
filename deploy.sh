#!/bin/bash
# Script de déploiement pour Soamibango
# Usage: ./deploy.sh [production|staging]

set -e

ENVIRONMENT=${1:-production}
REMOTE_USER="your_user"
REMOTE_HOST="your_server.com"
REMOTE_PATH="/var/www/soamibango"

echo "🚀 Déploiement vers $ENVIRONMENT..."

# Build
echo "📦 Construction du projet..."
npm run build

# Vérifier le build
if [ ! -d "dist" ]; then
    echo "❌ Erreur: Le dossier dist n'existe pas"
    exit 1
fi

echo "✅ Build réussi"

# Options de déploiement
if [ "$ENVIRONMENT" = "production" ]; then
    echo "📤 Déploiement en production..."
    rsync -avz --delete dist/ $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/
    
    echo "🔄 Redémarrage du serveur..."
    ssh $REMOTE_USER@$REMOTE_HOST "sudo systemctl restart nginx"
    
    echo "✅ Déploiement production réussi!"

elif [ "$ENVIRONMENT" = "staging" ]; then
    echo "📤 Déploiement en staging..."
    rsync -avz --delete dist/ $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH-staging/
    
    echo "✅ Déploiement staging réussi!"
else
    echo "❌ Environnement inconnu: $ENVIRONMENT"
    echo "Usage: ./deploy.sh [production|staging]"
    exit 1
fi

echo "🎉 Déploiement terminé avec succès!"
