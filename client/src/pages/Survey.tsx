import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { GRADES, CLASSES, SURVEY_QUESTIONS } from "../../../shared/survey";
import { ArrowRight, ArrowLeft, GraduationCap, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const QUESTIONS_PER_PAGE = 4;

export default function Survey() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<"info" | "questions" | "submitting">("info");
  const [studentName, setStudentName] = useState("");
  const [grade, setGrade] = useState("");
  const [classNumber, setClassNumber] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(SURVEY_QUESTIONS.length / QUESTIONS_PER_PAGE);
  const currentQuestions = useMemo(
    () => SURVEY_QUESTIONS.slice(currentPage * QUESTIONS_PER_PAGE, (currentPage + 1) * QUESTIONS_PER_PAGE),
    [currentPage]
  );

  const answeredOnCurrentPage = currentQuestions.filter((q) => answers[q.id]).length;
  const allCurrentPageAnswered = answeredOnCurrentPage === currentQuestions.length;
  const totalAnswered = Object.keys(answers).length;
  const progress = step === "info" ? 0 : ((totalAnswered / SURVEY_QUESTIONS.length) * 100);

  const submitMutation = trpc.survey.submit.useMutation({
    onSuccess: (data) => {
      // Store result in sessionStorage for the result page
      sessionStorage.setItem("surveyResult", JSON.stringify({
        studentName,
        grade,
        classNumber,
        classification: data.classification,
      }));
      navigate("/result");
    },
    onError: (error) => {
      toast.error(error.message || "حدث خطأ أثناء إرسال الاستبيان");
      setStep("questions");
    },
  });

  const handleStartSurvey = () => {
    if (!studentName.trim()) {
      toast.error("يرجى إدخال اسم الطالبة");
      return;
    }
    if (!grade) {
      toast.error("يرجى اختيار الصف الدراسي");
      return;
    }
    if (!classNumber) {
      toast.error("يرجى اختيار رقم الفصل");
      return;
    }
    setStep("questions");
  };

  const handleNext = () => {
    if (!allCurrentPageAnswered) {
      toast.error("يرجى الإجابة على جميع الأسئلة في هذه الصفحة");
      return;
    }
    if (currentPage < totalPages - 1) {
      setCurrentPage((p) => p + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((p) => p - 1);
    }
  };

  const handleSubmit = () => {
    if (totalAnswered < SURVEY_QUESTIONS.length) {
      toast.error("يرجى الإجابة على جميع الأسئلة");
      return;
    }
    setStep("submitting");
    submitMutation.mutate({
      studentName: studentName.trim(),
      grade: grade as "1" | "2" | "3",
      classNumber: classNumber as "1" | "2" | "3" | "4" | "5" | "6",
      answers,
    });
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "learning_style": return "أنماط التعلم";
      case "behavioral_pattern": return "أنماط السلوك";
      case "support_level": return "مستوى الدعم";
      default: return "";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "learning_style": return "bg-indigo-100 text-indigo-700";
      case "behavioral_pattern": return "bg-blue-100 text-blue-700";
      case "support_level": return "bg-teal-100 text-teal-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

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
                <p className="text-white/70 text-xs">استبيان أنماط التعلم</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="text-white/80 hover:text-white hover:bg-white/15"
            >
              <ArrowRight className="w-4 h-4 ml-1" />
              الرئيسية
            </Button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      {step !== "info" && (
        <div className="bg-card border-b border-border py-3">
          <div className="container">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">التقدم في الاستبيان</span>
              <span className="text-sm font-bold text-primary">
                {totalAnswered} / {SURVEY_QUESTIONS.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      )}

      <main className="container py-8 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Step 1: Student Info */}
          {step === "info" && (
            <motion.div
              key="info"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-border/60 shadow-sm">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl font-bold text-card-foreground">
                    مرحباً بكِ في استبيان أنماط التعلم
                  </CardTitle>
                  <p className="text-muted-foreground mt-2">
                    يرجى إدخال بياناتك قبل البدء في الاستبيان
                  </p>
                </CardHeader>
                <CardContent className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold">
                      اسم الطالبة <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="أدخلي اسمك الكامل"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="text-right"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-bold">
                      الصف الدراسي <span className="text-destructive">*</span>
                    </Label>
                    <Select value={grade} onValueChange={setGrade}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختاري الصف الدراسي" />
                      </SelectTrigger>
                      <SelectContent>
                        {GRADES.map((g) => (
                          <SelectItem key={g.value} value={g.value}>
                            {g.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-bold">
                      رقم الفصل <span className="text-destructive">*</span>
                    </Label>
                    <Select value={classNumber} onValueChange={setClassNumber}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختاري رقم الفصل" />
                      </SelectTrigger>
                      <SelectContent>
                        {CLASSES.map((c) => (
                          <SelectItem key={c.value} value={c.value}>
                            الفصل {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleStartSurvey}
                    className="w-full py-6 text-lg font-bold rounded-xl"
                    size="lg"
                  >
                    ابدئي الاستبيان
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Questions */}
          {step === "questions" && (
            <motion.div
              key={`questions-${currentPage}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-center mb-2">
                <span className="text-sm text-muted-foreground">
                  الصفحة {currentPage + 1} من {totalPages}
                </span>
              </div>

              {currentQuestions.map((question, qIndex) => {
                const globalIndex = currentPage * QUESTIONS_PER_PAGE + qIndex + 1;
                return (
                  <Card key={question.id} className="border-border/60 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-primary font-bold text-sm">{globalIndex}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getCategoryColor(question.category)}`}>
                              {getCategoryLabel(question.category)}
                            </span>
                            {answers[question.id] && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            )}
                          </div>
                          <h3 className="text-base font-bold text-card-foreground leading-relaxed">
                            {question.text}
                          </h3>
                        </div>
                      </div>

                      <RadioGroup
                        value={answers[question.id] || ""}
                        onValueChange={(value) =>
                          setAnswers((prev) => ({ ...prev, [question.id]: value }))
                        }
                        className="space-y-3 pr-11"
                      >
                        {question.options.map((option) => (
                          <label
                            key={option.value}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                              answers[question.id] === option.value
                                ? "border-primary bg-primary/5 shadow-sm"
                                : "border-border/60 hover:border-primary/30 hover:bg-muted/30"
                            }`}
                          >
                            <RadioGroupItem value={option.value} id={`${question.id}-${option.value}`} />
                            <span className="text-sm leading-relaxed">{option.text}</span>
                          </label>
                        ))}
                      </RadioGroup>
                    </CardContent>
                  </Card>
                );
              })}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={currentPage === 0}
                  className="gap-2"
                >
                  <ArrowRight className="w-4 h-4" />
                  السابق
                </Button>

                {currentPage < totalPages - 1 ? (
                  <Button
                    onClick={handleNext}
                    disabled={!allCurrentPageAnswered}
                    className="gap-2"
                  >
                    التالي
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={totalAnswered < SURVEY_QUESTIONS.length}
                    className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    إرسال الاستبيان
                  </Button>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Submitting */}
          {step === "submitting" && (
            <motion.div
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-lg font-bold text-foreground">جارٍ تحليل إجاباتك...</p>
              <p className="text-muted-foreground mt-2">يرجى الانتظار لحظات</p>
            </motion.div>
          )}
        </AnimatePresence>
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
