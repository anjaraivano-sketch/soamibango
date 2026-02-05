#!/bin/bash
# Health check script pour Soamibango
# Vérifie que tout est prêt pour la production

echo "🔍 Vérification de la santé du projet..."
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

CHECKS_PASSED=0
CHECKS_FAILED=0

check_command() {
    if command -v "$1" &> /dev/null; then
        echo -e "${GREEN}✅${NC} $1 installé"
        ((CHECKS_PASSED++))
    else
        echo -e "${RED}❌${NC} $1 non installé"
        ((CHECKS_FAILED++))
    fi
}

check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅${NC} $1 existe"
        ((CHECKS_PASSED++))
    else
        echo -e "${RED}❌${NC} $1 manquant"
        ((CHECKS_FAILED++))
    fi
}

check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✅${NC} $1 existe"
        ((CHECKS_PASSED++))
    else
        echo -e "${RED}❌${NC} $1 manquant"
        ((CHECKS_FAILED++))
    fi
}

echo "📦 Dépendances:"
check_command "node"
check_command "npm"
check_command "git"

echo ""
echo "📂 Fichiers et dossiers:"
check_file "package.json"
check_file "vite.config.ts"
check_file "tsconfig.json"
check_file ".eslintrc.json"
check_dir "src"
check_dir "server"

echo ""
echo "🏗️  Build:"
if npm run lint > /dev/null 2>&1; then
    echo -e "${GREEN}✅${NC} ESLint sans erreurs"
    ((CHECKS_PASSED++))
else
    echo -e "${YELLOW}⚠️ ${NC} ESLint a des avertissements (non bloquant)"
fi

if npm run test > /dev/null 2>&1; then
    echo -e "${GREEN}✅${NC} Tests passent"
    ((CHECKS_PASSED++))
else
    echo -e "${RED}❌${NC} Tests échouent"
    ((CHECKS_FAILED++))
fi

if npm run build > /dev/null 2>&1; then
    echo -e "${GREEN}✅${NC} Build réussit"
    ((CHECKS_PASSED++))
else
    echo -e "${RED}❌${NC} Build échoue"
    ((CHECKS_FAILED++))
fi

echo ""
echo "📊 Distribution:"
if [ -d "dist" ]; then
    SIZE=$(du -sh dist | cut -f1)
    FILES=$(find dist -type f | wc -l)
    echo -e "${GREEN}✅${NC} Dossier dist existe"
    echo "   Taille: $SIZE"
    echo "   Fichiers: $FILES"
    ((CHECKS_PASSED++))
else
    echo -e "${RED}❌${NC} Dossier dist n'existe pas"
    ((CHECKS_FAILED++))
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "Résultat: ${GREEN}✅ $CHECKS_PASSED réussi${NC} | ${RED}❌ $CHECKS_FAILED échoué${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ $CHECKS_FAILED -eq 0 ]; then
    echo -e "\n${GREEN}🚀 Le projet est prêt pour le déploiement!${NC}\n"
    exit 0
else
    echo -e "\n${RED}⚠️  Veuillez corriger les erreurs avant de déployer.${NC}\n"
    exit 1
fi
