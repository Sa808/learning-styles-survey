import { integer, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const surveyResponses = sqliteTable("survey_responses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  studentName: text("student_name").notNull(),
  grade: text("grade", { enum: ["1", "2", "3"] }).notNull(),
  classNumber: text("class_number", { enum: ["1", "2", "3", "4", "5", "6"] }).notNull(),
  answers: text("answers", { mode: "json" }).notNull(), // Record<string, string>
  learningStyle: text("learning_style", { enum: ["visual", "auditory", "kinesthetic"] }).notNull(),
  behavioralPattern: text("behavioral_pattern", { enum: ["initiative", "shy", "distracted", "leadership"] }).notNull(),
  supportLevel: text("support_level", { enum: ["needs_support", "average", "advanced"] }).notNull(),
  scoresJson: text("scores_json", { mode: "json" }).notNull(),
  submittedAt: integer("submitted_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export type SurveyResponse = typeof surveyResponses.$inferSelect;
export type InsertSurveyResponse = typeof surveyResponses.$inferInsert;
