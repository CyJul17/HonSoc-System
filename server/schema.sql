CREATE EXTENSION IF NOT EXIST btree_gist; 

CREATE TABLE users (
    id SERIAL PRIMARY KEY, 
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL, 
    password_hash TEXT NOT NULL,
    user_role TEXT NOT NULL CHECK (user_role IN ('admin','mentor', 'mentee'))
);

CREATE TABLE logbook (
    id SERIAL PRIMARY KEY, 
    user_id INT NOT NULL REFERENCES users(id),
    borrowers_name TEXT NOT NULL,
    borrow_in TIMESTAMPTZ NOT NULL DEFAULT now(), 
    borrow_out TIMESTAMPTZ
);

CREATE TABLE annoucements (
    id SERIAL PRIMARY KEY, 
    authot_id INT NOT NULL REFERENCES userd(id), 
    title TEXT NOT NULL, 
    body TEXT NOT NULL, 
    create_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE booking (
    id SERIAL PRIMARY KEY, 
    mentor_id INT NOT NULL REFERENCES users(id),
    mentee_id INT NOT NULL REFERENCES users(id),
    subjects TEXT NOT NULL, 
    start_time TIMESTAMPTZ NOT NULL, 
    end_time TIMESTAMPTZ NOT NULL, 

    CHECK (end_time > start_time), 

    EXCLUDE USING gist(
        mentor_id WITH =, 
        tstzrange(start_time, end_time) WITH && 
    )
);