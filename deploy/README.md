# Deploy to the server

Merging to `main` builds two images and pushes them to Docker Hub. These steps run them on the server.
The set-up follows the course example, [fs69-deploy](https://github.com/potikanond/fs69-deploy).

You need Docker Compose 2.30 or later on the server: check with `docker compose version`.

## First time

```
git clone https://github.com/NoomSai/Super-Community-Platform.git
cd Super-Community-Platform/deploy
cp .env.example .env
nano .env
docker compose pull
docker compose up -d
```

In `.env`, set the two passwords. The other values are ready to use.

## New version

```
git pull
docker compose pull
docker compose up -d
```

## Check

- `docker compose ps` shows three containers that are `Up`, and the database is `healthy`
- `cat logs/migration.log` ends with `migrations finished`
- `http://SERVER:PORT/api/health` shows `"status":"ok"` and the commit that is running
- `http://SERVER:PORT` shows that all three parts work, and `ยังไม่มีชุมชน` next to Database, because it starts empty

## Look inside the database

In [DBeaver](https://dbeaver.io), make a PostgreSQL connection through an SSH tunnel:

- **SSH** tab: the server's address, our user name and password for the server
- **Main** tab: host `localhost`, port `5009`, database `noomsai`, user `noomsai_app`, and `POSTGRES_APP_PASSWORD` from `.env`

Only read data this way. Change tables with a file in `backend/internal/database/migrations/`.

## If something is wrong

- `docker compose logs backend` shows the API's errors
- The database reads the passwords in `.env` only on its first start. Changing them later does not change the database
- `docker compose down -v` deletes all data. Do not use it on a server with real data
