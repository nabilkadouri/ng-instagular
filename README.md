# Guide de Déploiement du Projet Instangular

Ce document fournit les instructions nécessaires pour installer, lancer et conteneuriser l'application **Instangular**.  
Il est destiné aux techniciens et aux développeurs.

## 1. Préparation de l'Environnement Local (Développement)
### A. Installation des prérequis
Assurez-vous que les outils suivants sont installés sur votre machine et correspondent aux versions spécifiées pour éviter tout problème de compatibilité.

### Git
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

### Node.js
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

### npm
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

### Angular CLI
- **Installation** :
```bash
npm install -g @angular/cli@20.3.1
```

- **Commande de vérification** :
```bash
ng version
```
- **Version attendue** : 20.3.1

### B. Démarrage Rapide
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
## 2. Déploiement sur sur Apache (OVH / Debian)
### 2.1 Préparation du Serveur de Déploiement
Se connecter au serveur via SSH:
- **Ouvrez un terminal sur votre machine locale.**

- **Utilisez la commande ssh pour vous connecter.**
```bash
ssh debian@xxxxxxx
```
- **Mise à jour du système du serveur**
```bash
sudo apt update && sudo apt upgrade
```
### 2.2 Installation des prérequis de serveur :
Si ce n'est pas déja fait.
Installer Apache, Git, NVM/Node (si build sur serveur) et Certbot :

### Apache
```bash
sudo apt update
sudo apt install -y apache2 git curl
```
Modifiez les droits du dossiers /var/www/html :
```bash
$ cd /var/www/html/
$ sudo chown -R www-data:www-data .
$ sudo chmod -R 774 .
$ sudo usermod -a -G www-data debian
```
Quittez votre serveur et retournez y pour que les modifications prennent effet.
### Certbot
```bash
$ sudo apt-get update && sudo apt-get upgrade -y
$ sudo apt-get install snapd -y
$ sudo snap install core
$ sudo snap install --classic certbot
$ sudo ln -s /snap/bin/certbot /usr/bin/certbot
```
Pour générer un certficat, exécutez cette commande : 
```bash
$ sudo certbot --apache
```
### git
```bash
sudo apt-get install git -y
```

### NVM + Node (si tu veux builder sur le serveur)
curl -o- <https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh> | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"
nvm install 22.19.0
nvm use 22.19.0
npm install -g npm@10.9.3 @angular/cli@20.3.1

### 2.3 Configuration d'Apache :
- **Activation du module mod_rewrite--


## 3. Build de l'application Angular
### 3.0. Transfert des variables d'environnement (si gitignored)
```bash
scp -r src/environments/ debian@xxxxx:/chemin/vers/votre/projet/src/
```
### 3.1. Lancer le build production
```bash
ng build --configuration=production
```
- **Fichiers générés dans `dist/instangular`**


### 3.2. Tester le build localement
```bash
npx http-server dist/instangular
```
- **Accessible sur  http://localhost:8080**


### 3.3. Copier les fichiers de production

- **Copiez le contenu de `dist/instangular` dans le dossier `www` de WAMP :**
```bash
sudo cp -r dist/instangular/* /var/www/html/
```

### 3.4 Créez un fichier ng-instangular.conf dans /etc/apache2/sites-available  et insérez ce VirtualHost :
Pour qu’Angular fonctionne correctement, le serveur doit :

```bash
<VirtualHost *:80>
        ServerName instangular.fr
        DocumentRoot /var/www/html/ng-instangular/dist/instangular/browser
        
        <Directory "/var/www/html/ng-instangular/dist/instangular/browser">
                AllowOverride All
                Require all granted
                <IfModule mod_rewrite.c>

                  RewriteEngine On
                  RewriteBase /

                  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_URI} -f [OR]
                  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_URI} -d
                  RewriteRule ^ - [L]

                  RewriteRule ^ /index.html

                </IfModule>
        </Directory>
</VirtualHost>Module>
```
- **mod_rewrite doit être activé :**
- **Redémarrez Apache**

```bash
sudo a2enmod rewrite
sudo systemctl restart apache2
```

### 3.5. Vérifier la mise en ligne

- **Ouvrez votre navigateur et accédez à :**

```bash
http://localhost/instangular/
```

L’application Angular devrait fonctionner correctement avec toutes les routes gérées par `index.html`.
