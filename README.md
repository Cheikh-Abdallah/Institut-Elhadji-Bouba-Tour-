# Site Web - Institut Elhadji Bouba Touré

## 🕌 Description du Projet

Site web moderne et professionnel pour l'Institut Elhadji Bouba Touré, un centre d'enseignement coranique situé à Dakar, Mariste 2. Le site présente les formations, l'équipe, l'histoire et permet aux visiteurs de contacter l'institut facilement.

## ✨ Fonctionnalités

### 🎨 Design & Interface
- Design moderne et responsive (mobile-first)
- Charte graphique : Vert foncé (#0B614B) et Doré (#C19A6B)
- Animations fluides et effets visuels
- Police Google Fonts : Poppins et Cairo
- Interface intuitive et accessible

### 📱 Responsive Design
- Compatible avec tous les appareils (desktop, tablette, mobile)
- Menu burger responsive
- Grilles adaptatives
- Images optimisées

### ⚡ Fonctionnalités JavaScript
- Navigation fluide avec scroll automatique
- Menu burger interactif
- Slider automatique pour les témoignages
- Lightbox pour la galerie photos
- Validation complète des formulaires
- Animations au scroll
- Bouton retour en haut
- Filtrage dynamique de la galerie
- Compteurs animés

### 📄 Pages du Site

1. **index.html** - Page d'accueil
   - Section héros avec animation
   - Présentation de l'institut
   - Aperçu des formations
   - Galerie d'images
   - Témoignages avec slider
   - Contact rapide

2. **about.html** - À propos
   - Histoire du fondateur Elhadji Bouba Touré
   - Chronologie de l'institut
   - Présentation de l'équipe
   - Mission, vision, valeurs

3. **formations.html** - Formations
   - Programme Internat (détaillé)
   - Programme Externat (détaillé)
   - Cours du Week-end (détaillé)
   - Matières enseignées
   - Procédure d'inscription
   - FAQ sur les formations

4. **galerie.html** - Galerie
   - Galerie photos avec filtres
   - Lightbox pour agrandir les images
   - Section vidéos intégrées
   - Statistiques de la galerie

5. **contact.html** - Contact
   - Formulaire de contact complet
   - Validation JavaScript avancée
   - Informations de contact
   - Carte Google Maps intégrée
   - FAQ contact
   - Horaires d'ouverture

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique et accessible
- **CSS3** : Styles modernes avec Flexbox et Grid
- **JavaScript (Vanilla)** : Interactions et animations
- **Font Awesome** : Icônes vectorielles
- **Google Fonts** : Typographies (Poppins, Cairo)
- **Google Maps** : Intégration de carte

## 📁 Structure des Fichiers

```
Institut Elhadji Bouba Toure/
│
├── index.html              # Page d'accueil
├── about.html              # Page à propos
├── formations.html         # Page formations
├── galerie.html           # Page galerie
├── contact.html           # Page contact
│
├── CSS/
│   └── style.css          # Styles CSS principaux
│
├── JS/
│   └── script.js          # Scripts JavaScript
│
└── assets/
    ├── images/            # Images du site
    │   ├── logo.png       # Logo de l'institut
    │   └── gallery/       # Images de galerie
    ├── icons/             # Icônes personnalisées
    └── videos/            # Vidéos (si nécessaires)
```

## 🚀 Installation et Utilisation

### Prérequis
- Serveur web (Apache, Nginx, ou serveur local)
- Navigateur web moderne

### Installation
1. Clonez ou téléchargez les fichiers dans votre répertoire web
2. Placez le dossier dans `htdocs` (XAMPP) ou votre répertoire web
3. Accédez à `http://localhost/Institut Elhadji Bouba Toure/`

### Configuration
1. **Images** : Ajoutez vos images dans le dossier `assets/images/`
2. **Logo** : Le logo est déjà configuré (`assets/images/logo.png`)
3. **Contact** : Vérifiez les numéros de téléphone et email dans les fichiers
4. **Google Maps** : Ajustez les coordonnées dans `contact.html` si nécessaire

## 📞 Informations de Contact

- **Nom** : Institut Elhadji Bouba Touré
- **Adresse** : Dakar, Mariste 2, Sénégal
- **Téléphones** : +221 77 508 39 69 / +221 78 115 48 83
- **Email** : institutelhadjiboubatoure@gmail.com

## 🎯 Formations Proposées

1. **Programme Internat**
   - Formation complète en résidence
   - Hébergement et repas inclus
   - Encadrement 24h/24

2. **Programme Externat**
   - Formation journalière
   - Retour en famille le soir
   - Suivi personnalisé

3. **Cours du Week-end**
   - Idéal pour actifs et scolarisés
   - Samedi et dimanche
   - Rythme adapté

## ✅ Fonctionnalités Avancées

### Accessibilité
- Navigation au clavier
- Liens de saut au contenu
- Textes alternatifs pour images
- Contraste respecté

### SEO
- Balises meta optimisées
- Structure sémantique HTML5
- Open Graph et Twitter Cards
- Données structurées JSON-LD

### Performance
- Images lazy loading
- CSS et JS minifiés
- Préchargement de pages
- Optimisation mobile

### Sécurité
- Validation côté client et serveur
- Protection CSRF
- Sanitisation des entrées

## 🔧 Maintenance

### Mise à jour du contenu
1. **Témoignages** : Modifier dans `index.html` et pages concernées
2. **Galerie** : Ajouter images dans `assets/images/gallery/` et mettre à jour `galerie.html`
3. **Équipe** : Modifier dans `about.html`
4. **Formations** : Ajuster les détails dans `formations.html`

### Sauvegarde
- Sauvegardez régulièrement le dossier complet
- Versionning des modifications importantes
- Test sur environnement de développement

## 📱 Compatibilité

- ✅ Chrome (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Edge (dernières versions)
- ✅ Appareils mobiles (iOS, Android)

## 🎨 Personnalisation

### Couleurs
Modifiez les variables CSS dans `style.css` :
```css
:root {
    --primary-green: #0B614B;
    --primary-gold: #C19A6B;
    --light-beige: #F5F3F0;
    /* ... */
}
```

### Fonts
Changez les polices dans la section d'import CSS :
```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
```

## 📧 Support

Pour toute question technique ou suggestion d'amélioration, contactez l'équipe de développement ou l'institut directement.

## 📄 Licence

Site développé pour l'Institut Elhadji Bouba Touré - Tous droits réservés © 2024

---

**Développé avec ❤️ pour l'excellence dans l'enseignement coranique**