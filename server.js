const express = require('express');
const { Pool } = require('pg');
const app = express();

app.use(express.json());
app.use(express.static('public')); 

const pool = new Pool({
    user: 'postgres',
    host: 'db.fwnxdmlzgeogfyaxpmty.supabase.co',
    database: 'postgres',
    password: 'Poorva@1008', // Use plain password here
    port: 5432,
    ssl: { rejectUnauthorized: false }
});

// GET: Check if ID exists
app.get('/api/project/:id', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM project_table WHERE project_id = $1', [req.params.id]);
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Not Found');
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Save new record
app.post('/api/project', async (req, res) => {
    const { project_id, project_name, assigned_to, assignment_date, deadline } = req.body;
    try {
        await pool.query(
            'INSERT INTO project_table (project_id, project_name, assigned_to, assignment_date, deadline) VALUES ($1, $2, $3, $4, $5)',
            [project_id, project_name, assigned_to, assignment_date, deadline]
        );
        res.status(201).send('Data Saved Successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error: " + err.message);
    }
});

// PUT: Update existing record
app.put('/api/project/:id', async (req, res) => {
    const { project_name, assigned_to, assignment_date, deadline } = req.body;
    try {
        await pool.query(
            'UPDATE project_table SET project_name=$1, assigned_to=$2, assignment_date=$3, deadline=$4 WHERE project_id=$5',
            [project_name, assigned_to, assignment_date, deadline, req.params.id]
        );
        res.send('Data Updated Successfully');
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));