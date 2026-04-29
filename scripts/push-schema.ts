/**
 * Script to push the schema to the database.
 * Run with: npx tsx scripts/push-schema.ts
 */
import "dotenv/config";
import pg from "pg";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

async function pushSchema() {
  const client = new pg.Client({ connectionString: DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await client.connect();
  console.log("Connected to database. Creating enums and tables...");

  // Create enums
  await client.query(`DO $$ BEGIN CREATE TYPE grade AS ENUM ('1', '2', '3'); EXCEPTION WHEN duplicate_object THEN null; END $$`);
  await client.query(`DO $$ BEGIN CREATE TYPE class_number AS ENUM ('1', '2', '3', '4', '5', '6'); EXCEPTION WHEN duplicate_object THEN null; END $$`);
  await client.query(`DO $$ BEGIN CREATE TYPE learning_style AS ENUM ('visual', 'auditory', 'kinesthetic'); EXCEPTION WHEN duplicate_object THEN null; END $$`);
  await client.query(`DO $$ BEGIN CREATE TYPE behavioral_pattern AS ENUM ('initiative', 'shy', 'distracted', 'leadership'); EXCEPTION WHEN duplicate_object THEN null; END $$`);
  await client.query(`DO $$ BEGIN CREATE TYPE support_level AS ENUM ('needs_support', 'average', 'advanced'); EXCEPTION WHEN duplicate_object THEN null; END $$`);

  // Create survey_responses table
  await client.query(`CREATE TABLE IF NOT EXISTS survey_responses (
    id SERIAL PRIMARY KEY,
    student_name VARCHAR(255) NOT NULL,
    grade grade NOT NULL,
    class_number class_number NOT NULL,
    answers JSON NOT NULL,
    learning_style learning_style NOT NULL,
    behavioral_pattern behavioral_pattern NOT NULL,
    support_level support_level NOT NULL,
    scores_json JSON NOT NULL,
    submitted_at TIMESTAMP DEFAULT NOW() NOT NULL
  )`);

  console.log("Schema pushed successfully!");
  await client.end();
}

pushSchema().catch(err => {
  console.error("Failed to push schema:", err);
  process.exit(1);
});
