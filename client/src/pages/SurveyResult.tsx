import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  LEARNING_STYLES,
  BEHAVIORAL_PATTERNS,
  SUPPORT_LEVELS,
  GRADES,
  EDUCATIONAL_RECOMMENDATIONS,
  type ClassificationResult,
} from "../../../shared/survey";
import { GraduationCap, Home, BookOpen, Users, Award, Lightbulb, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface StoredResult {
  studentName: string;
  grade: string;
  classNumber: string;
  classification: ClassificationResult;
}

export default function SurveyResult() {
  const [, navigate] = useLocation();
  const [result, setResult] = useState<StoredResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("surveyResult");
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!result) return null;

  const { classification } = result;
  const ls = LEARNING_STYLES[classification.learningStyle];
  const bp = BEHAVIORAL_PATTERNS[classification.behavioralPattern];
  const sl = SUPPORT_LEVELS[classification.supportLevel];

  const gradeName = GRADES.find((g) => g.value === result.grade)?.label || "";

  const lsRecs = EDUCATIONAL_RECOMMENDATIONS[classification.learningStyle];
  const bpRecs = EDUCATIONAL_RECOMMENDATIONS[classification.behavioralPattern];
  const slRecs = EDUCATIONAL_RECOMMENDATIONS[classification.supportLevel];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="hero-gradient text-white py-6">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-7 h-7" />
              <div>
                <h1 className="text-lg font-bold">المتوسطة العشرون - الدمام</h1>
                <p className="text-white/70 text-xs">نتيجة الاستبيان</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="text-white/80 hover:text-white hover:bg-white/15"
            >
              <Home className="w-4 h-4 ml-1" />
              الرئيسية
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8 max-w-3xl mx-auto">
        {/* Student Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-border/60 shadow-sm mb-6 overflow-hidden">
            <div className="bg-primary/5 border-b border-border/40 p-5 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-card-foreground mb-1">
                تم تحليل إجاباتك بنجاح!
              </h2>
              <p className="text-muted-foreground text-sm">
                {result.studentName} - {gradeName} - الفصل {result.classNumber}
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Classification Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            {
              icon: BookOpen,
              title: "نمط التعلم",
              value: ls.label,
              description: ls.description,
              color: ls.color,
              bgClass: "bg-indigo-50",
              iconClass: "text-indigo-600",
            },
            {
              icon: Users,
              title: "النمط السلوكي",
              value: bp.label,
              description: bp.description,
              color: bp.color,
              bgClass: "bg-blue-50",
              iconClass: "text-blue-600",
            },
            {
              icon: GraduationCap,
              title: "مستوى الدعم",
              value: sl.label,
              description: sl.description,
              color: sl.color,
              bgClass: "bg-teal-50",
              iconClass: "text-teal-600",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Card className="border-border/60 shadow-sm h-full">
                <CardContent className="p-5 text-center">
                  <div className={`w-12 h-12 rounded-xl ${item.bgClass} flex items-center justify-center mx-auto mb-3`}>
                    <item.icon className={`w-6 h-6 ${item.iconClass}`} />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">{item.title}</p>
                  <p className="text-lg font-bold mb-2" style={{ color: item.color }}>
                    {item.value}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-border/60 shadow-sm mb-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-bold text-card-foreground">نصائح لتحسين تعلّمك</h3>
              </div>

              <div className="space-y-5">
                {[lsRecs, bpRecs, slRecs].filter(Boolean).map((rec, idx) => (
                  <div key={idx}>
                    <h4 className="text-sm font-bold text-foreground/80 mb-2">{rec!.title}</h4>
                    <ul className="space-y-1.5">
                      {rec!.recommendations.slice(0, 3).map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <ArrowRight className="w-3.5 h-3.5 mt-1 text-primary shrink-0" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => {
              sessionStorage.removeItem("surveyResult");
              navigate("/survey");
            }}
            variant="outline"
            className="gap-2"
          >
            تعبئة استبيان جديد
          </Button>
          <Button onClick={() => navigate("/")} className="gap-2">
            <Home className="w-4 h-4" />
            العودة للرئيسية
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 mt-8">
        <div className="container text-center">
          <p className="text-muted-foreground text-xs">
            المتوسطة العشرون - الدمام | تصميم: سارة ماجد القحطاني
          </p>
        </div>
      </footer>
    </div>
  );
}
