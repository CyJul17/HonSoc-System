const express = require("express");
const { Pool } = require("pg");

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL});

app.use(express.json());

app.get("/api/health", async(_req, res) => {
    try {
        await pool.query("SELECT 1");
        res.json({ok: true});
    } catch {
        res.status(500).json({ok: false});
    }
});

const thePort = process.env.PORT || 3000; 
app.listen(thePort, () => console.log(`API is listening on ${thePort}`));