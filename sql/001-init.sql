BEGIN;

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,

    CONSTRAINT users_email_uniq UNIQUE (email)
);

CREATE TABLE favoritos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo VARCHAR(100) NOT NULL CHECK (char_length(trim(titulo)) > 0),
    url VARCHAR(2048) NOT NULL,
    descripcion VARCHAR(1000) NOT NULL DEFAULT '',
    user_id UUID NOT NULL REFERENCES users(id)
);

COMMIT;