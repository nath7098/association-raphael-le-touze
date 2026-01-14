# 📝 Guide de gestion du contenu

Ce dossier contient tout le contenu éditable du site "Au grand galop – Le Touze Raphaël".

Tous les fichiers sont au format **YAML**, très simple à éditer même sans connaissances techniques.

## 📁 Structure des fichiers

```
content/
├── config/
│   └── site.yml          # Configuration globale du site
├── home/                 # Page d'accueil
│   ├── hero.yml         # Section hero (haut de page)
│   ├── about.yml        # Section "À propos"
│   ├── values.yml       # Section "Nos valeurs"
│   └── support.yml      # Section "Pourquoi soutenir"
├── project/             # Page "Le Projet"
│   ├── hero.yml
│   ├── mission.yml      # Mission de l'association
│   ├── parcours.yml     # Parcours de Raphaël
│   ├── budget.yml       # Besoins financiers
│   └── objectives.yml   # Objectifs 2025
└── support/             # Page "Soutenir"
    ├── hero.yml
    ├── donation.yml     # Appel aux dons
    ├── transparency.yml # Utilisation des dons
    ├── other-ways.yml   # Autres moyens de soutenir
    └── thanks.yml       # Remerciements
```

## ✏️ Comment éditer le contenu

### 1. Configuration globale (`config/site.yml`)

Ce fichier contient les informations qui s'appliquent à tout le site :

```yaml
# Informations principales
title: "Au grand galop – Le Touze Raphaël"
description: "Soutenez Raphaël Le Touze..."

# ⚠️ IMPORTANT : Modifier le lien HelloAsso ici
helloAssoUrl: "https://www.helloasso.com/..."

# Chemins des images
images:
  hero: "/img/img_1.png"
  portrait: "/img/img_2.png"
  withHorse: "/img/img_3.png"
```

**Pour changer le lien HelloAsso** : Modifiez la ligne `helloAssoUrl`.

### 2. Modifier les textes

Chaque fichier YAML contient des sections éditables. Par exemple, dans `home/hero.yml` :

```yaml
title: "Au grand galop"
description: "Soutenir l'excellence équestre française"
badge: "Cavalier de compétition officielle"
```

**Pour modifier** : Changez simplement le texte entre guillemets.

### 3. Modifier les listes (valeurs, objectifs, etc.)

Dans `home/values.yml`, vous pouvez éditer les valeurs :

```yaml
items:
  - icon: "i-lucide-trophy"
    title: "Performance"
    description: "Viser l'excellence dans chaque compétition..."

  - icon: "i-lucide-target"
    title: "Engagement"
    description: "Un investissement total..."
```

**Pour ajouter une valeur** : Copiez un bloc et modifiez-le.
**Pour supprimer une valeur** : Supprimez tout le bloc (de `- icon:` à `description: "..."`).

### 4. Modifier les images

Pour changer une image :

1. Placez votre nouvelle image dans le dossier `public/img/`
2. Modifiez le chemin dans `config/site.yml`

Exemple :
```yaml
images:
  hero: "/img/nouvelle-image.png"  # ← Changez ici
```

### 5. Icônes

Les icônes proviennent de [Lucide Icons](https://lucide.dev/icons/).

Format : `i-lucide-nom-icone`

Exemples courants :
- `i-lucide-heart` → ❤️
- `i-lucide-trophy` → 🏆
- `i-lucide-star` → ⭐
- `i-lucide-sparkles` → ✨

## 🔄 Appliquer les modifications

Après avoir modifié un fichier :

1. **Sauvegardez le fichier**
2. **Rechargez la page** dans votre navigateur
3. Les modifications apparaissent **automatiquement** !

## ⚠️ Règles importantes

### ✅ À FAIRE
- Respecter l'indentation (espaces au début des lignes)
- Toujours mettre les textes entre guillemets `"..."`
- Sauvegarder avant de tester

### ❌ À NE PAS FAIRE
- Ne pas supprimer les `:`
- Ne pas mélanger espaces et tabulations
- Ne pas oublier les tirets `-` devant les éléments de liste

## 📋 Exemples de modifications courantes

### Changer le titre de la page d'accueil

**Fichier :** `home/hero.yml`

```yaml
title: "Nouveau titre ici"  # ← Modifiez cette ligne
```

### Ajouter un objectif 2025

**Fichier :** `project/objectives.yml`

Ajoutez ce bloc à la fin de la liste `items:` :

```yaml
  - icon: "i-lucide-star"
    title: "Nouvel objectif"
    description: "Description de l'objectif..."
```

### Modifier le lien de don

**Fichier :** `config/site.yml`

```yaml
helloAssoUrl: "https://votre-nouveau-lien.com"  # ← Modifiez ici
```

## 🆘 Besoin d'aide ?

Si vous rencontrez un problème :

1. Vérifiez que vous avez bien sauvegardé le fichier
2. Vérifiez qu'il n'y a pas d'erreur de syntaxe (guillemets, indentation)
3. Consultez les exemples dans les autres fichiers

---

**Bon courage ! 🏇**
