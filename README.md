# PostWriter

Une application web Next.js pour créer et publier des posts LinkedIn et Facebook avec un éditeur de texte riche, une banque d'emojis, des blocs réutilisables, une checklist de publication et des outils IA.

## 🚀 Fonctionnalités

### MVP (Version actuelle)

1. **Éditeur de texte riche (TipTap)**
   - Formatage : gras, italique, souligné, barré, surlignage
   - Titres (H1, H2) et paragraphes
   - Alignements (gauche, centre, droite)
   - Listes à puces et numérotées
   - Citations
   - Indentation
   - Annuler/Refaire

2. **Sélection de plateforme**
   - Switch entre LinkedIn et Facebook
   - Compteur de caractères adapté (3000 pour LinkedIn, 63206 pour Facebook)
   - Barre de progression visuelle

3. **Styles d'écriture (Ton)**
   - Dropdown avec 5 presets : Sobre, Inspirant, Storytelling, Punchy, Premium
   - Application de styles visuels (taille, interligne, espacement)

4. **Banque d'emojis**
   - Panel latéral avec recherche
   - Catégories : Smileys & People, Gestures, Objects, Symbols, Flags
   - Insertion au curseur

5. **Blocs mémorisés**
   - 4 blocs par défaut : CTA, Signature 2 lignes, Hashtags, Disclaimer
   - Création de jusqu'à 10 blocs personnalisés
   - Édition et suppression des blocs custom
   - Sauvegarde dans localStorage
   - Insertion au curseur

6. **Checklist "Avant de publier"**
   - 6 éléments : Hook, Valeur, Exemple, CTA, Respiration, Emojis
   - Cases à cocher avec sauvegarde dans localStorage
   - Barre de progression
   - Réinitialisation

7. **Outils IA**
   - **Revue IA** : Analyse structurée (clarté, ton, longueur, punchlines, risques)
   - **Améliorer** : Réécriture optimisée du post
   - **Idées** : 3 angles de post suggérés
   - Interface en drawer modal

8. **Export**
   - Copier en format LinkedIn (conversion automatique)
   - Copier en format Facebook
   - Copier texte brut
   - Conversion HTML vers texte compatible plateforme

## 🛠️ Technologies

- **Next.js 14+** (App Router)
- **TypeScript**
- **TailwindCSS**
- **TipTap** (éditeur de texte riche)
- **date-fns** (formatage de dates)
- **lucide-react** (icônes)
- **localStorage** (stockage local - MVP)

## 📦 Installation

1. **Cloner le projet** (si applicable) ou naviguer dans le dossier :
```bash
cd postwriter2
```

2. **Installer les dépendances** :
```bash
npm install
```

3. **Lancer le serveur de développement** :
```bash
npm run dev
```

4. **Ouvrir dans le navigateur** :
```
http://localhost:3000
```

## 🏗️ Structure du projet

```
postwriter2/
├── app/
│   ├── api/
│   │   └── ai/
│   │       └── route.ts          # Route API pour les fonctionnalités IA
│   ├── globals.css                # Styles globaux
│   ├── layout.tsx                 # Layout principal
│   └── page.tsx                   # Page d'accueil (avec dynamic import)
├── components/
│   ├── AIPanel.tsx                # Panel IA (drawer)
│   ├── Checklist.tsx              # Checklist de publication
│   ├── EditorContainer.tsx        # Container principal de l'éditeur
│   ├── EmojiPanel.tsx             # Banque d'emojis
│   ├── PostEditor.tsx             # Composant éditeur principal
│   ├── SavedBlocks.tsx            # Blocs mémorisés
│   ├── ToneSelector.tsx           # Sélecteur de ton
│   ├── Toolbar.tsx                # Barre d'outils TipTap
│   └── TopBar.tsx                 # Barre supérieure
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎯 Utilisation

### Créer un post

1. Sélectionnez la plateforme (LinkedIn ou Facebook)
2. Choisissez un ton d'écriture dans le dropdown "Ton"
3. Rédigez votre contenu dans l'éditeur
4. Utilisez la toolbar pour formater le texte
5. Insérez des emojis via le bouton "#"
6. Ajoutez des blocs réutilisables via le bouton "@"
7. Vérifiez votre post avec la checklist
8. Utilisez les outils IA pour améliorer votre contenu
9. Exportez en cliquant sur "Exporter" et choisissez le format

### Gérer les blocs

1. Cliquez sur le bouton "@" pour ouvrir le panel
2. Cliquez sur "Créer un bloc" pour ajouter un nouveau bloc
3. Remplissez le nom et le contenu
4. Cliquez sur "Insérer" pour ajouter le bloc au curseur
5. Utilisez les icônes d'édition/suppression pour modifier les blocs custom

### Utiliser l'IA

1. Cliquez sur l'icône ✨ pour ouvrir le panel IA
2. Choisissez une action :
   - **Revue IA** : Obtenez une analyse détaillée de votre post
   - **Améliorer** : Générez une version optimisée
   - **Idées** : Recevez 3 angles de post suggérés
3. Pour "Améliorer", vous pouvez appliquer la version suggérée

## 🔧 Configuration

### API IA

L'API IA est actuellement en mode mock (`/app/api/ai/route.ts`). Pour intégrer OpenAI :

1. Ajoutez votre clé API dans `.env.local` :
```
OPENAI_API_KEY=your_key_here
```

2. Modifiez `/app/api/ai/route.ts` pour utiliser l'API OpenAI

### localStorage

Les données sont stockées localement dans le navigateur :
- `postwriter_saved_blocks` : Blocs personnalisés
- `postwriter_checklist` : État de la checklist

## 🐛 Résolution de problèmes

### L'éditeur ne s'affiche pas

- Vérifiez que vous utilisez `dynamic` avec `{ ssr: false }` dans `page.tsx`
- Assurez-vous que `immediatelyRender: false` est configuré dans `useEditor`

### Erreurs de compilation

- Vérifiez que toutes les dépendances sont installées : `npm install`
- Vérifiez les erreurs TypeScript : `npm run lint`

## 📋 Roadmap

### Phase 2 (À venir)

- [ ] Intégration OpenAI réelle pour l'IA
- [ ] Sauvegarde automatique des brouillons
- [ ] Historique des versions
- [ ] Templates de posts prédéfinis
- [ ] Export en image (PNG/JPEG)
- [ ] Planification de publication
- [ ] Analytics de performance
- [ ] Mode sombre
- [ ] Support multilingue
- [ ] Backend avec base de données
- [ ] Authentification utilisateur
- [ ] Partage de blocs entre utilisateurs

### Améliorations techniques

- [ ] Tests unitaires et d'intégration
- [ ] Optimisation des performances
- [ ] PWA (Progressive Web App)
- [ ] Support mobile amélioré
- [ ] Accessibilité (a11y)

## 📝 Notes techniques

### Stabilité

- TipTap est utilisé avec `immediatelyRender: false` pour éviter les problèmes d'hydratation
- La page principale utilise `dynamic(..., { ssr: false })` pour désactiver le SSR de l'éditeur
- Pas d'utilisation de `@apply` dans `globals.css` (classes Tailwind inline uniquement)

### Limitations actuelles

- Stockage local uniquement (pas de synchronisation cloud)
- API IA en mode mock
- Pas de sauvegarde automatique
- Pas de gestion de versions

## 📄 Licence

Ce projet est privé.

## 👤 Auteur

Développé avec Next.js et TypeScript.

---

**Version actuelle** : MVP 1.0.0

