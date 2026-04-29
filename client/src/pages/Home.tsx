import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { BookOpen, ClipboardList, BarChart3, GraduationCap, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero Section */}
      <header className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="container relative z-10 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-5 py-2 mb-6">
              <GraduationCap className="w-5 h-5" />
              <span className="text-sm font-medium">وزارة التعليم - المملكة العربية السعودية</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
              المتوسطة العشرون - الدمام
            </h1>

            <div className="w-24 h-1 bg-white/40 mx-auto rounded-full mb-6" />

            <h2 className="text-xl md:text-2xl font-bold mb-3 text-white/95">
              استبيان أنماط التعلم
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
              أداة تربوية متخصصة لتحديد نمط التعلم المفضل لكل طالبة،
              بهدف تحسين العملية التعليمية وتقديم تجربة تعلّم مخصصة
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate("/survey")}
                className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-8 py-6 rounded-xl shadow-lg shadow-black/10"
              >
                <ClipboardList className="w-5 h-5 ml-2" />
                ابدئي الاستبيان
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/dashboard")}
                className="border-white/40 text-white hover:bg-white/15 font-bold text-lg px-8 py-6 rounded-xl bg-transparent"
              >
                <BarChart3 className="w-5 h-5 ml-2" />
                لوحة تحكم المعلمة
              </Button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Features Section */}
      <section className="container py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            كيف يعمل الاستبيان؟
          </h3>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            ثلاث خطوات بسيطة لتحديد نمط التعلم المناسب
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: ClipboardList,
              title: "تعبئة الاستبيان",
              description: "تجيب الطالبة على 20 سؤالاً مصمماً بعناية لتحديد نمط تعلمها وسلوكها الدراسي",
              step: "١",
            },
            {
              icon: Sparkles,
              title: "التحليل التلقائي",
              description: "يقوم النظام بتحليل الإجابات وتصنيف الطالبة حسب نمط التعلم والسلوك ومستوى الدعم",
              step: "٢",
            },
            {
              icon: BarChart3,
              title: "النتائج والتوصيات",
              description: "تحصل المعلمة على تقارير مفصلة مع توصيات تربوية مخصصة لكل فئة من الطالبات",
              step: "٣",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
            >
              <Card className="card-hover border-border/60 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-3xl flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">{feature.step}</span>
                </div>
                <CardContent className="p-6 pt-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-card-foreground">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Classification Types Section */}
      <section className="bg-muted/50 py-16 md:py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              أنماط التصنيف
            </h3>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              يصنّف الاستبيان كل طالبة في ثلاثة محاور رئيسية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Learning Styles */}
            <Card className="border-border/60">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-bold text-card-foreground">أنماط التعلم</h4>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "بصري", color: "bg-indigo-500" },
                    { name: "سمعي", color: "bg-amber-500" },
                    { name: "حركي", color: "bg-emerald-500" },
                  ].map((style) => (
                    <div key={style.name} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${style.color}`} />
                      <span className="text-sm text-card-foreground">{style.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Behavioral Patterns */}
            <Card className="border-border/60">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-bold text-card-foreground">أنماط السلوك</h4>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "مبادرة", color: "bg-blue-500" },
                    { name: "خجولة", color: "bg-purple-500" },
                    { name: "مشتتة", color: "bg-red-500" },
                    { name: "قيادية", color: "bg-sky-500" },
                  ].map((pattern) => (
                    <div key={pattern.name} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${pattern.color}`} />
                      <span className="text-sm text-card-foreground">{pattern.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Support Levels */}
            <Card className="border-border/60">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-teal-600" />
                  </div>
                  <h4 className="text-lg font-bold text-card-foreground">مستوى الدعم</h4>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "تحتاج دعم", color: "bg-red-500" },
                    { name: "متوسطة", color: "bg-amber-500" },
                    { name: "متقدمة", color: "bg-emerald-500" },
                  ].map((level) => (
                    <div key={level.name} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${level.color}`} />
                      <span className="text-sm text-card-foreground">{level.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 mt-auto">
        <div className="container text-center">
          <p className="text-muted-foreground text-sm mb-2">
            المتوسطة العشرون - الدمام
          </p>
          <p className="text-muted-foreground text-xs">
            تصميم وإعداد: <span className="font-bold text-foreground/70">سارة ماجد القحطاني</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
