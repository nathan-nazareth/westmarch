import { Database } from 'bun:sqlite';
const db = new Database(process.argv[2]);
const jobs = db.query(`SELECT id, name, expression, job_type, enabled, agent_alias, session_target, last_status, last_run, next_run, substr(prompt,1,200) AS prompt_head FROM cron_jobs ORDER BY id`).all();
for (const j of jobs) console.log(JSON.stringify(j));
console.log('--- runs summary');
for (const r of db.query(`SELECT job_id, status, COUNT(*) n, MAX(finished_at) last FROM cron_runs GROUP BY job_id, status ORDER BY last DESC`).all()) console.log(JSON.stringify(r));
console.log('--- 15 most recent runs');
for (const r of db.query(`SELECT job_id, started_at, status, duration_ms, execution, substr(output,1,150) AS out FROM cron_runs ORDER BY started_at DESC LIMIT 15`).all()) console.log(JSON.stringify(r));
