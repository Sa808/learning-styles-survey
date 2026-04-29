import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import path from "path";
import { surveyResponses, type InsertSurveyResponse, type SurveyResponse } from "../drizzle/schema";

const DB_PATH = process.env.DATABASE_PATH || path.resolve(import.meta.dirname, "..", "data", "survey.db");

// Ensure data directory exists
import fs from "fs";
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const sqlite = new Database(DB_PATH);
sqlite.pragma("journal_mode = WAL");

const db = drizzle(sqlite);

// Auto-create table on startup
sqlite.exec(`CREATE TABLE IF NOT EXISTS survey_responses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_name TEXT NOT NULL,
  grade TEXT NOT NULL CHECK(grade IN ('1','2','3')),
  class_number TEXT NOT NULL CHECK(class_number IN ('1','2','3','4','5','6')),
  answers TEXT NOT NULL,
  learning_style TEXT NOT NULL CHECK(learning_style IN ('visual','auditory','kinesthetic')),
  behavioral_pattern TEXT NOT NULL CHECK(behavioral_pattern IN ('initiative','shy','distracted','leadership')),
  support_level TEXT NOT NULL CHECK(support_level IN ('needs_support','average','advanced')),
  scores_json TEXT NOT NULL,
  submitted_at INTEGER NOT NULL DEFAULT (unixepoch())
)`);

export function getDb() {
  return db;
}

export async function insertSurveyResponse(data: InsertSurveyResponse): Promise<void> {
  db.insert(surveyResponses).values(data).run();
}

export async function getSurveyResponses(filters?: {
  grade?: string;
  classNumber?: string;
}): Promise<SurveyResponse[]> {
  const conditions = [];
  if (filters?.grade) {
    conditions.push(eq(surveyResponses.grade, filters.grade as "1" | "2" | "3"));
  }
  if (filters?.classNumber) {
    conditions.push(eq(surveyResponses.classNumber, filters.classNumber as "1" | "2" | "3" | "4" | "5" | "6"));
  }

  if (conditions.length > 0) {
    return db.select().from(surveyResponses).where(and(...conditions)).orderBy(surveyResponses.submittedAt).all();
  }

  return db.select().from(surveyResponses).orderBy(surveyResponses.submittedAt).all();
}

export async function getSurveySummary() {
  const allResponses = db.select().from(surveyResponses).all();

  const summary = {
    total: allResponses.length,
    byLearningStyle: { visual: 0, auditory: 0, kinesthetic: 0 } as Record<string, number>,
    byBehavioralPattern: { initiative: 0, shy: 0, distracted: 0, leadership: 0 } as Record<string, number>,
    bySupportLevel: { needs_support: 0, average: 0, advanced: 0 } as Record<string, number>,
    byGrade: { '1': 0, '2': 0, '3': 0 } as Record<string, number>,
    byGradeAndClass: {} as Record<string, Record<string, number>>,
  };

  for (const r of allResponses) {
    summary.byLearningStyle[r.learningStyle] = (summary.byLearningStyle[r.learningStyle] || 0) + 1;
    summary.byBehavioralPattern[r.behavioralPattern] = (summary.byBehavioralPattern[r.behavioralPattern] || 0) + 1;
    summary.bySupportLevel[r.supportLevel] = (summary.bySupportLevel[r.supportLevel] || 0) + 1;
    summary.byGrade[r.grade] = (summary.byGrade[r.grade] || 0) + 1;

    const key = `${r.grade}-${r.classNumber}`;
    if (!summary.byGradeAndClass[key]) {
      summary.byGradeAndClass[key] = { visual: 0, auditory: 0, kinesthetic: 0 };
    }
    summary.byGradeAndClass[key][r.learningStyle] = (summary.byGradeAndClass[key][r.learningStyle] || 0) + 1;
  }

  return summary;
}

export async function deleteSurveyResponse(id: number): Promise<void> {
  db.delete(surveyResponses).where(eq(surveyResponses.id, id)).run();
}
