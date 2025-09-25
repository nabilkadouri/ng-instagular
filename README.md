# Guide de Déploiement du Projet Instangular

Ce document fournit les instructions nécessaires pour installer, lancer et conteneuriser l'application **Instangular**.  
Il est destiné aux techniciens et aux développeurs.

## 1. Prérequis
Assurez-vous que les outils suivants sont installés sur votre machine et correspondent aux versions spécifiées pour éviter tout problème de compatibilité.

## Git
- **Installation** :
```bash
Avec Linux (Debian/Ubuntu) :

sudo add-apt-repository ppa:git-core/ppa
sudo apt update
sudo apt install git=1:2.51.0-*
```

```bash
Avec MacOS (Homebrew ): :

brew install git@2.51.0
brew link --force git@2.51.0
```

Avec Windows

Télécharger l’installeur officiel :  
[👉 Git for Windows 2.51.0](https://github.com/git-for-windows/git/releases/tag/v2.51.0.windows.1)


- **Commande de vérification** :  
```bash
  git --version
```
- **Version attendue** : 2.51.0  

## Node.js
- **Installation** :
```bash
Avec NVM (recommandé pour Linux/Mac) :

nvm install 22.19.0
nvm use 22.19.0
```
```bash
Avec Linux (Debian/Ubuntu sans NVM) :

curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs=22.19.0-*
```
```bash
Avec MacOS :

brew install node@22.19.0
brew link --force node@22.19.0
```
- **Commande de vérification** :  
```bash
  node --version
```
- **Version attendue** : v22.19.0 

## npm
- **Installation** :
```bash
Installation / Mise à jour :

npm install -g npm@10.9.3
```
- **Commande de vérification** :  
```bash
  npm --version
```
- **Version attendue** : 10.9.3 

## Angular CLI
- **Installation** :
```bash
npm install -g @angular/cli@20.3.1
```

- **Commande de vérification** :
```bash
ng version
```
- **Version attendue** : 20.3.1

## 2. Démarrage Rapide
Suivez ces étapes pour lancer l'application en mode développement.

### Cloner le dépôt
```bash
git clone https://github.com/votre-utilisateur/instangular.git
```

### Naviguer dans le dossier du projet
```bash
cd instangular
```

### Installer les dépendances
```bash
npm install
```

### Lancer l'application
```bash
npm start
```
### 2.1. Dépendances du projet

Après npm install, voici les principales librairies utilisées dans Instangular :

| Package                        | Version       | Rôle / Description |
|--------------------------------|---------------|------------------|
| @angular/core                   | 20.3.0        | Noyau d’Angular |
| @angular/cli                    | 20.3.1        | Interface en ligne de commande Angular |
| @angular/router                 | 20.3.0        | Gestion des routes |
| @angular/forms                  | 20.3.0        | Gestion des formulaires et validations |
| rxjs                            | 7.8.2         | Programmation réactive |
| zone.js                         | 0.15.1        | Gestion des zones pour Angular |
| typescript                      | 5.9.2         | Typage pour Angular |
| @angular-devkit/build-angular   | 20.3.1        | Outils de build Angular |
| @angular-devkit/schematics      | 20.3.1        | Génération de code / scaffolding |
| @schematics/angular             | 20.3.1        | Génération de composants, modules, etc. |

#### ⚡ Vérifier les versions installées :
```bash
npm list --depth=0
```

#### ⚡ Installer ou mettre à jour une dépendance spécifique :
```bash
Exemple pour les cores

npm install @angular/core@20.3.0
```
## 3. Build de l'application Angular
### 3.1. Lancer le build production
```bach
ng build --prod
```

- **Fichiers générés dans `dist/instangular`**

- **Build optimisé et minifié**

### 3.2. Build avec environnement spécifique
```bash
ng build --configuration=production
```

Pour développement :
```bash
ng build --configuration=development
```

### 3.3. Servir le build localement
```bash
npx http-server dist/instangular
```
- **Accessible sur  http://localhost:8080**

## 4. Déploiement sur WAMP
### 4.1. Copier les fichiers de production

- **Copiez le contenu de `dist/instangular` dans le dossier `www` de WAMP :**
```bash
sudo cp -r dist/instangular/* /var/www/html/
```

### 4.2. Configurer Apache pour Angular
Pour qu’Angular fonctionne correctement, le serveur doit :

1 **Créer un le fichier `.htaccess` dans `/var/www/html/` :

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
- **mod_rewrite doit être activé :**
```bash
sudo a2enmod rewrite
sudo systemctl restart apache2
```
2 **Activer le module mod_rewrite dans WAMP :**

- **Cliquez sur l’icône WAMP → Apache → Modules Apache → cochez rewrite_module**
- **Redémarrez WAMP (ou Apache via WAMP)**

### 4.3. Vérifier la mise en ligne

- **Ouvrez votre navigateur et accédez à :**

```bash
http://localhost/instangular/
```

L’application Angular devrait fonctionner correctement avec toutes les routes gérées par `index.html`.
