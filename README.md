# Guide de Déploiement du Projet Instangular

Ce document fournit les instructions nécessaires pour installer et déployer l'application **Instangular** sur un serveur **Apache Debian**. Il est destiné aux techniciens et aux développeurs.

---

## 1. Préparation de l'Environnement Local (Développement)

Cette section couvre les outils à installer sur votre machine de développement pour pouvoir travailler sur le projet.

### A. Installation des prérequis

Assurez-vous que les outils suivants sont installés et correspondent aux versions spécifiées.

* **Git**
    * **Installation** : (Vos commandes pour Linux, macOS, Windows)
    * **Version attendue** : `2.51.0`

* **Node.js et npm**
    * **Installation** : (Vos commandes pour NVM, Linux, macOS)
    * **Version attendue Node** : `v22.19.0`
    * **Version attendue npm** : `10.9.3`

* **Angular CLI**
    * **Installation** : `npm install -g @angular/cli@20.3.1`
    * **Version attendue** : `20.3.1`

### B. Démarrage Rapide (Développement)

Pour lancer l'application en mode développement, suivez ces étapes :

1.  **Clonez le dépôt et naviguez dans le dossier**
    ```bash
    git clone [https://github.com/votre-utilisateur/instangular.git](https://github.com/votre-utilisateur/instangular.git)
    cd instangular
    ```

2.  **Installez les dépendances**
    ```bash
    npm install
    ```

3.  **Lancez l'application**
    ```bash
    npm start
    ```

---

## 2. Déploiement sur le serveur

Cette section détaille les étapes à suivre pour mettre l'application en production.

### A. Préparation du serveur

1.  **Connectez-vous à votre serveur via SSH**
    ```bash
    ssh debian@xxxxxxx
    ```

2.  **Mettez à jour le système**
    ```bash
    sudo apt update && sudo apt upgrade
    ```

3.  **Installation des outils nécessaires**
    ```bash
    # Installation d'Apache, Git, et Certbot
    sudo apt install -y apache2 git curl snapd
    sudo snap install core
    sudo snap install --classic certbot
    sudo ln -s /snap/bin/certbot /usr/bin/certbot
    sudo certbot --apache
    ```

4.  **Configuration des droits d'accès**
    ```bash
    cd /var/www/html/
    sudo mkdir ng-instangular
    sudo chown -R debian:www-data ng-instangular
    sudo chmod -R 775 ng-instangular
    ```

### B. Build et transfert de l'application (en local)

1.  **Transfert des variables d'environnement (si gitignored)**
    ```bash
    scp -r src/environments/ debian@xxxxx:/var/www/html/ng-instangular/src/
    ```

2.  **Lancez la compilation sur votre machine locale**
    ```bash
    ng build --configuration=production
    ```

3.  **Transférez le dossier de build vers le serveur**
    ```bash
    scp -r dist/instangular/* debian@xxxxxxx:/var/www/html/ng-instangular/
    ```

### C. Configuration d'Apache

1.  **Créez un hôte virtuel**
    ```bash
    sudo nano /etc/apache2/sites-available/ng-instangular.conf
    ```
    Collez le contenu suivant dans le fichier, puis enregistrez :
    ```apache
    <VirtualHost *:80>
        ServerName instangular.fr
        DocumentRoot /var/www/html/ng-instangular/

        <Directory "/var/www/html/ng-instangular/">
            AllowOverride All
            Require all granted
        </Directory>

        <IfModule mod_rewrite.c>
            RewriteEngine On
            RewriteBase /
            RewriteRule ^index.html$ - [L]
            RewriteCond %{REQUEST_FILENAME} !-f
            RewriteCond %{REQUEST_FILENAME} !-d
            RewriteRule . /index.html [L]
        </IfModule>
    </VirtualHost>
    ```

2.  **Activez le site et redémarrez Apache**
    ```bash
    sudo a2ensite ng-instangular.conf
    sudo a2enmod rewrite
    sudo systemctl restart apache2
    ```

---

## 3. Vérification Finale

* **Avec un nom de domaine** : `http://instangular.fr`
* **Avec l'adresse IP** : `http://votre_adresse_ip_publique/`