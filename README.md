# TP4 - Nuxt API & MySQL (Bières Favorites)

Ce projet est une application Nuxt démontrant l'utilisation d'un back-end intégré communiquant avec une base de données MySQL.


---

## Utilisation du projet

### 1. Lancer la base de données (Docker)
Assurez-vous d'avoir Docker installé. Lancez MySQL avec les identifiants requis par le TP :

```bash
docker run -d --name mysql-td4 -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=movies -p 3307:3306 mysql:8.0
```
*(Note : Nous utilisons le port **3307** pour éviter les conflits si vous avez déjà un MySQL local).*

### 2. Initialiser les tables
Une fois le conteneur lancé, créez les tables nécessaires dans la base de données :

```bash
npx tsx init_db.ts
```

*Attendez quelques secondes avant de lancer cette commande, le temps que la bd soit prête.*

### 3. Lancer l'application Nuxt
Installez les dépendances puis lancez le serveur de développement :

```bash
npm install
npm run dev
```

---

## Architecture
- `server/api/` : Contient les routes d'API (GET, POST, DELETE).
- `app/app.vue` : Interface utilisateur simple et épurée.
- `init_db.ts` : Script utilitaire pour créer les tables.
