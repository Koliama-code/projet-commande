
# Blueprint : Application de Boulangerie "Krishna"

## I. Aperçu du Projet

L'objectif est de développer une application de commande en ligne complète pour la boulangerie "Krishna" à Kisangani. Cette application permettra aux clients de consulter les produits, de passer des commandes directement sur le site, et fournira une interface d'administration robuste pour la gestion des commandes et le suivi des ventes.

## II. Conception et Fonctionnalités

### 1. Design et Esthétique

*   **Palette de couleurs :** Une palette moderne et chaleureuse inspirée de l'image fournie, dominée par le jaune moutarde (#F3D381), le noir et le blanc, pour une ambiance à la fois gourmande et élégante.
*   **Typographie :** Une police de caractères audacieuse et percutante pour les titres, et une police claire et lisible pour les textes.
*   **Images :** Des images de haute qualité et appétissantes des produits, mises en valeur dans des cartes de produits au design épuré.
*   **Icônes :** Utilisation d'icônes pour améliorer la navigation et la compréhension.
*   **Interactivité :** Des animations et transitions fluides au survol pour une expérience utilisateur dynamique et engageante.

### 2. Barre de Navigation

*   **Responsive :** La barre de navigation s'adaptera à la taille de l'écran.
*   **Mobile :** Sur les petits écrans, elle se transformera en un menu hamburger pour une navigation optimisée.
*   **Design :** Un logo centré avec un fond jaune moutarde, et des liens de navigation clairs et espacés.

### 3. Page d'Accueil (Landing Page)

*   **Titre :** "Fait Maison"
*   **Héro :** Une grande section avec une image de produit alléchante, un titre percutant et un appel à l'action clair ("Commander maintenant").
*   **Code Promo :** Une section dédiée pour mettre en avant les promotions en cours.
*   **Meilleures Ventes :** Une grille présentant les 4 produits les plus populaires pour inciter à l'achat.

### 4. Catalogue de Produits

*   **Route :** `/produits`
*   **Affichage :** Les produits sont regroupés par catégories (Pains, Viennoiseries, Gâteaux) pour une navigation intuitive.
*   **Cartes de produits :** Un design de carte de produit harmonisé avec celui de la page d'accueil, avec une image, un nom, un prix et un bouton "Ajouter au panier".

### 5. Panier et Commande

*   **Panier flottant :** Un panier d'achat toujours visible en bas à droite de l'écran pour une meilleure expérience utilisateur.
*   **Page de paiement (`/checkout`) :** Un design épuré et professionnel, avec un récapitulatif de commande clair et un formulaire de saisie convivial.
*   **Page de confirmation (`/confirmation`) :** Une page de confirmation de commande moderne et rassurante, avec un récapitulatif détaillé et un bouton pour confirmer la commande via WhatsApp.
*   **Intégration WhatsApp :** Après chaque commande, un message WhatsApp pré-rempli est généré pour être envoyé au numéro `+243998525877`.

### 6. Page d'Administration

*   **Route :** `/admin`
*   **Tableau de bord :** Une page affichant des statistiques de ventes en temps réel.
*   **Données :** Les commandes sont stockées dans un fichier `orders.json`.
*   **Gestion des commandes :**
    *   Affiche la liste de toutes les commandes.
    *   Permet à l'administrateur d'accepter ou de rejeter chaque commande.
    *   Met à jour le statut de la commande en temps réel.
*   **Statistiques :**
    *   Affiche le nombre de commandes "Lancées", "Acceptées", "En cours" et "Rejetées".
    *   Graphiques simples pour visualiser les ventes.

## III. Technologies

*   **Framework :** Next.js (avec le App Router)
*   **Styling :** Tailwind CSS
*   **Données :** Fichiers JSON locaux pour les produits et les commandes.
*   **Actions de serveur :** Pour la création et la mise à jour des commandes.

## IV. Plan d'Implémentation Actuel

1.  **Refonte visuelle complète :**
    *   Création d'une nouvelle page d'accueil (landing page) inspirée du design fourni.
    *   Harmonisation du design de la page des produits.
    *   Mise à jour du design de la barre de navigation, des pages de paiement et de confirmation.
