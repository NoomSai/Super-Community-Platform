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

In `.env`, set the two passwords, our project name and port, and the Docker Hub account.

## New version

```
git pull
docker compose pull
docker compose up -d
```

## Check

- `docker compose ps` shows three containers that are `Up`, and the database is `healthy`
- `cat logs/migration.log` ends with `seed finished`
- `http://SERVER:PORT/api/health` shows `"status":"ok"` and the commit that is running
- `http://SERVER:PORT` shows the sample communities

## If something is wrong

- `docker compose logs backend` shows the API's errors
- The database reads the passwords in `.env` only on its first start. Changing them later does not change the database
- `docker compose down -v` deletes all data. Do not use it on a server with real data
