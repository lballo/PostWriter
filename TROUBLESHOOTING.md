# Guide de dépannage - Erreur "Cannot GET"

## Problème
L'erreur "Cannot GET" signifie que le serveur Next.js ne démarre pas correctement, généralement parce que les dépendances ne sont pas installées.

## Solution

### Étape 1 : Installer les dépendances

Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
cd /Users/lauraballo/Desktop/Appcursor/postwriter2
npm install
```

Si vous avez une erreur de permissions, essayez :

```bash
sudo npm install
```

Ou utilisez yarn si npm ne fonctionne pas :

```bash
yarn install
```

### Étape 2 : Vérifier l'installation

Vérifiez que le dossier `node_modules` a été créé :

```bash
ls -la node_modules
```

### Étape 3 : Lancer le serveur

```bash
npm run dev
```

Vous devriez voir :
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

### Étape 4 : Ouvrir dans le navigateur

Ouvrez `http://localhost:3000` dans votre navigateur.

## Erreur "@node (6-13)"

Si vous voyez l'erreur `@node (6-13)` lors de l'installation :

### Solution 1 : Nettoyer le cache npm

```bash
# Nettoyer le cache npm
npm cache clean --force

# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstaller
npm install
```

### Solution 2 : Utiliser legacy-peer-deps

Un fichier `.npmrc` a été créé avec `legacy-peer-deps=true`. Si l'erreur persiste :

```bash
npm install --legacy-peer-deps
```

## Si le problème persiste

### Vérifier la version de Node.js

Next.js 14 nécessite Node.js 18.17 ou supérieur :

```bash
node --version
```

Vous avez Node.js v24.11.1, ce qui est compatible. Si vous avez une version plus ancienne, installez une version récente de Node.js.

### Nettoyer et réinstaller

```bash
# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Nettoyer le cache
npm cache clean --force

# Réinstaller avec legacy-peer-deps
npm install --legacy-peer-deps

# Relancer
npm run dev
```

### Vérifier les erreurs de compilation

Si le serveur démarre mais affiche des erreurs, vérifiez la console du terminal pour voir les erreurs TypeScript ou de compilation.

## Commandes utiles

- `npm run dev` - Lancer le serveur de développement
- `npm run build` - Compiler l'application
- `npm run start` - Lancer le serveur de production
- `npm run lint` - Vérifier les erreurs de code

