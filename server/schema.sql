CREATE EXTENSION IF NOT EXISTS btree_gist; 

CREATE TABLE users (
    id SERIAL PRIMARY KEY, 
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL, 
    password_hash TEXT NOT NULL,
    user_role TEXT NOT NULL CHECK (user_role IN ('admin','mentor','mentee'))
);

CREATE TABLE logbook (
    id SERIAL PRIMARY KEY, 
    user_id INT NOT NULL REFERENCES users(id),
    borrowers_name TEXT NOT NULL,
    borrowers_course TEXT NOT NULL,
    borrow_in TIMESTAMPTZ NOT NULL DEFAULT now(), 
    borrow_out TIMESTAMPTZ,
    notes TEXT
);

CREATE TABLE announcements (
    id SERIAL PRIMARY KEY, 
    author_id INT NOT NULL REFERENCES users(id), 
    title TEXT NOT NULL, 
    body TEXT NOT NULL, 
    category TEXT NOT NULL, 
    is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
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

    CONSTRAINT no_mentor_overlap EXCLUDE USING gist(
        mentor_id WITH =,
        tstzrange(end_time > start_time) WITH && 
    )
);

ALTER TABLE booking
ADD CONSTRAINT no_mentee_overlap
EXCLUDE USING gist(
    mentee_id WITH =, 
    tstzrange(start_time, end_time) WITH && 
);