import { TEACHER_COOKIE_NAME, TEACHER_UNAUTHED_MSG } from "../shared/const";
import { TRPCError, initTRPC } from "@trpc/server";
import { z } from "zod";
import { insertSurveyResponse, getSurveyResponses, getSurveySummary, deleteSurveyResponse } from "./db";
import { classifyStudent, SURVEY_QUESTIONS } from "../shared/survey";
import { SignJWT, jwtVerify } from "jose";
import superjson from "superjson";
import type { Request, Response } from "express";
import type { CookieOptions } from "express";

// Context type
export interface TrpcContext {
  req: Request;
  res: Response;
}

export function createContext(opts: { req: Request; res: Response }): TrpcContext {
  return { req: opts.req, res: opts.res };
}

// Environment helpers
const ENV = {
  cookieSecret: process.env.JWT_SECRET ?? "default-secret-change-me",
  teacherPassword: process.env.TEACHER_PASSWORD ?? "",
};

// Cookie helpers
function isSecureRequest(req: Request) {
  if (req.protocol === "https") return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (!forwardedProto) return false;
  const protoList = Array.isArray(forwardedProto)
    ? forwardedProto
    : forwardedProto.split(",");
  return protoList.some(proto => proto.trim().toLowerCase() === "https");
}

function getSessionCookieOptions(req: Request): Pick<CookieOptions, "httpOnly" | "path" | "sameSite" | "secure"> {
  return {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: isSecureRequest(req),
  };
}

const t = initTRPC.context<TrpcContext>().create({ transformer: superjson });

// Teacher auth middleware - checks teacher_session cookie
const requireTeacher = t.middleware(async ({ ctx, next }) => {
  const cookieHeader = ctx.req.headers.cookie || "";
  const cookies = Object.fromEntries(
    cookieHeader.split(";").map(c => {
      const [key, ...rest] = c.trim().split("=");
      return [key, rest.join("=")];
    })
  );
  const teacherToken = cookies[TEACHER_COOKIE_NAME];

  if (!teacherToken) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: TEACHER_UNAUTHED_MSG });
  }

  try {
    const secret = new TextEncoder().encode(ENV.cookieSecret);
    const { payload } = await jwtVerify(teacherToken, secret, { algorithms: ["HS256"] });
    if (payload.role !== "teacher") {
      throw new Error("Not a teacher session");
    }
  } catch {
    throw new TRPCError({ code: "UNAUTHORIZED", message: TEACHER_UNAUTHED_MSG });
  }

  return next({ ctx });
});

const teacherProcedure = t.procedure.use(requireTeacher);
const publicProcedure = t.procedure;
const router = t.router;

export const appRouter = router({
  // Teacher password auth
  teacher: router({
    login: publicProcedure
      .input(z.object({ password: z.string().min(1, "يرجى إدخال الرقم السري") }))
      .mutation(async ({ input, ctx }) => {
        const correctPassword = ENV.teacherPassword;
        if (!correctPassword) {
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "لم يتم تكوين الرقم السري" });
        }
        if (input.password !== correctPassword) {
          throw new TRPCError({ code: "UNAUTHORIZED", message: "الرقم السري غير صحيح" });
        }

        // Create a teacher session JWT
        const secret = new TextEncoder().encode(ENV.cookieSecret);
        const token = await new SignJWT({ role: "teacher", name: "المعلمة" })
          .setProtectedHeader({ alg: "HS256", typ: "JWT" })
          .setExpirationTime(Math.floor((Date.now() + 24 * 60 * 60 * 1000) / 1000)) // 24 hours
          .sign(secret);

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(TEACHER_COOKIE_NAME, token, {
          ...cookieOptions,
          maxAge: 24 * 60 * 60 * 1000, // 24 hours
        });

        return { success: true };
      }),

    verify: publicProcedure.query(async ({ ctx }) => {
      const cookieHeader = ctx.req.headers.cookie || "";
      const cookies = Object.fromEntries(
        cookieHeader.split(";").map(c => {
          const [key, ...rest] = c.trim().split("=");
          return [key, rest.join("=")];
        })
      );
      const teacherToken = cookies[TEACHER_COOKIE_NAME];

      if (!teacherToken) {
        return { authenticated: false };
      }

      try {
        const secret = new TextEncoder().encode(ENV.cookieSecret);
        const { payload } = await jwtVerify(teacherToken, secret, { algorithms: ["HS256"] });
        if (payload.role === "teacher") {
          return { authenticated: true };
        }
      } catch {
        // Invalid token
      }

      return { authenticated: false };
    }),

    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(TEACHER_COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true };
    }),
  }),

  survey: router({
    submit: publicProcedure
      .input(z.object({
        studentName: z.string().min(2, 'يرجى إدخال اسم الطالبة'),
        grade: z.enum(['1', '2', '3']),
        classNumber: z.enum(['1', '2', '3', '4', '5', '6']),
        answers: z.record(z.string(), z.string()),
      }))
      .mutation(async ({ input }) => {
        const answeredQuestions = Object.keys(input.answers);
        const requiredQuestions = SURVEY_QUESTIONS.map(q => q.id);
        const missing = requiredQuestions.filter(q => !answeredQuestions.includes(q));
        if (missing.length > 0) {
          throw new Error(`يرجى الإجابة على جميع الأسئلة. الأسئلة المتبقية: ${missing.length}`);
        }

        const classification = classifyStudent(input.answers);

        await insertSurveyResponse({
          studentName: input.studentName,
          grade: input.grade,
          classNumber: input.classNumber,
          answers: input.answers,
          learningStyle: classification.learningStyle,
          behavioralPattern: classification.behavioralPattern,
          supportLevel: classification.supportLevel,
          scoresJson: classification.scores,
        });

        return { success: true, classification };
      }),

    getQuestions: publicProcedure.query(() => {
      return SURVEY_QUESTIONS;
    }),
  }),

  dashboard: router({
    getResponses: teacherProcedure
      .input(z.object({
        grade: z.string().optional(),
        classNumber: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        const responses = await getSurveyResponses({
          grade: input?.grade,
          classNumber: input?.classNumber,
        });
        return responses;
      }),

    getSummary: teacherProcedure.query(async () => {
      return getSurveySummary();
    }),

    deleteResponse: teacherProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteSurveyResponse(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
