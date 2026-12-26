#!/bin/bash
# PostgreSQL runs this once, when the database volume is still empty.
# It creates the user the API logs in with, which has fewer rights than the superuser.
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    REVOKE CONNECT ON DATABASE $POSTGRES_DB FROM public;
    REVOKE ALL ON SCHEMA public FROM PUBLIC;
    CREATE USER $POSTGRES_APP_USER WITH PASSWORD '$POSTGRES_APP_PASSWORD';
    GRANT ALL ON DATABASE $POSTGRES_DB TO $POSTGRES_APP_USER;
    GRANT ALL ON SCHEMA public TO $POSTGRES_APP_USER;
EOSQL
