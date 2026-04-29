import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import {
  GRADES,
  CLASSES,
  LEARNING_STYLES,
  BEHAVIORAL_PATTERNS,
  SUPPORT_LEVELS,
  EDUCATIONAL_RECOMMENDATIONS,
} from "../../../shared/survey";
import {
  BarChart3,
  Download,
  Printer,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Filter,
  LogOut,
  Loader2,
  Home,
  Lightbulb,
  ArrowRight,
  Table2,
  PieChart,
  FileText,
  Trash2,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from "recharts";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { motion } from "framer-motion";

const ALL_VALUE = "__all__";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const [gradeFilter, setGradeFilter] = useState(ALL_VALUE);
  const [classFilter, setClassFilter] = useState(ALL_VALUE);
  const [activeTab, setActiveTab] = useState("results");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Teacher auth verification
  const verifyQuery = trpc.teacher.verify.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  const loginMutation = trpc.teacher.login.useMutation({
    onSuccess: () => {
      toast.success("تم تسجيل الدخول بنجاح");
      setLoginError("");
      verifyQuery.refetch();
    },
    onError: (err) => {
      setLoginError(err.message || "الرقم السري غير صحيح");
    },
  });

  const logoutMutation = trpc.teacher.logout.useMutation({
    onSuccess: () => {
      toast.success("تم تسجيل الخروج");
      verifyQuery.refetch();
    },
  });

  const isAuthenticated = verifyQuery.data?.authenticated === true;

  const responsesQuery = trpc.dashboard.getResponses.useQuery(
    {
      grade: gradeFilter !== ALL_VALUE ? gradeFilter : undefined,
      classNumber: classFilter !== ALL_VALUE ? classFilter : undefined,
    },
    { enabled: isAuthenticated }
  );

  const summaryQuery = trpc.dashboard.getSummary.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const deleteMutation = trpc.dashboard.deleteResponse.useMutation({
    onSuccess: () => {
      toast.success("تم حذف الاستجابة بنجاح");
      responsesQuery.refetch();
      summaryQuery.refetch();
    },
    onError: () => {
      toast.error("حدث خطأ أثناء الحذف");
    },
  });

  const responses = responsesQuery.data || [];
  const summary = summaryQuery.data;

  // Chart data
  const learningStyleChartData = useMemo(() => {
    const counts: Record<string, number> = { visual: 0, auditory: 0, kinesthetic: 0 };
    responses.forEach((r) => {
      counts[r.learningStyle] = (counts[r.learningStyle] || 0) + 1;
    });
    return Object.entries(counts).map(([key, value]) => ({
      name: LEARNING_STYLES[key as keyof typeof LEARNING_STYLES]?.label || key,
      value,
      fill: LEARNING_STYLES[key as keyof typeof LEARNING_STYLES]?.color || "#888",
    }));
  }, [responses]);

  const behavioralChartData = useMemo(() => {
    const counts: Record<string, number> = { initiative: 0, shy: 0, distracted: 0, leadership: 0 };
    responses.forEach((r) => {
      counts[r.behavioralPattern] = (counts[r.behavioralPattern] || 0) + 1;
    });
    return Object.entries(counts).map(([key, value]) => ({
      name: BEHAVIORAL_PATTERNS[key as keyof typeof BEHAVIORAL_PATTERNS]?.label || key,
      value,
      fill: BEHAVIORAL_PATTERNS[key as keyof typeof BEHAVIORAL_PATTERNS]?.color || "#888",
    }));
  }, [responses]);

  const supportChartData = useMemo(() => {
    const counts: Record<string, number> = { needs_support: 0, average: 0, advanced: 0 };
    responses.forEach((r) => {
      counts[r.supportLevel] = (counts[r.supportLevel] || 0) + 1;
    });
    return Object.entries(counts).map(([key, value]) => ({
      name: SUPPORT_LEVELS[key as keyof typeof SUPPORT_LEVELS]?.label || key,
      value,
      fill: SUPPORT_LEVELS[key as keyof typeof SUPPORT_LEVELS]?.color || "#888",
    }));
  }, [responses]);

  const perClassBarData = useMemo(() => {
    const data: Record<string, { class: string; بصري: number; سمعي: number; حركي: number }> = {};
    responses.forEach((r) => {
      const key = `فصل ${r.classNumber}`;
      if (!data[key]) {
        data[key] = { class: key, بصري: 0, سمعي: 0, حركي: 0 };
      }
      if (r.learningStyle === "visual") data[key]["بصري"]++;
      else if (r.learningStyle === "auditory") data[key]["سمعي"]++;
      else if (r.learningStyle === "kinesthetic") data[key]["حركي"]++;
    });
    return Object.values(data).sort((a, b) => a.class.localeCompare(b.class));
  }, [responses]);

  const getGradeName = (grade: string) => GRADES.find((g) => g.value === grade)?.label || grade;
  const getLearningStyleLabel = (style: string) => LEARNING_STYLES[style as keyof typeof LEARNING_STYLES]?.label || style;
  const getBehavioralLabel = (pattern: string) => BEHAVIORAL_PATTERNS[pattern as keyof typeof BEHAVIORAL_PATTERNS]?.label || pattern;
  const getSupportLabel = (level: string) => SUPPORT_LEVELS[level as keyof typeof SUPPORT_LEVELS]?.label || level;

  const getLearningStyleColor = (style: string) => {
    const colors: Record<string, string> = { visual: "bg-indigo-100 text-indigo-700", auditory: "bg-amber-100 text-amber-700", kinesthetic: "bg-emerald-100 text-emerald-700" };
    return colors[style] || "bg-gray-100 text-gray-700";
  };
  const getBehavioralColor = (pattern: string) => {
    const colors: Record<string, string> = { initiative: "bg-blue-100 text-blue-700", shy: "bg-purple-100 text-purple-700", distracted: "bg-red-100 text-red-700", leadership: "bg-sky-100 text-sky-700" };
    return colors[pattern] || "bg-gray-100 text-gray-700";
  };
  const getSupportColor = (level: string) => {
    const colors: Record<string, string> = { needs_support: "bg-red-100 text-red-700", average: "bg-amber-100 text-amber-700", advanced: "bg-emerald-100 text-emerald-700" };
    return colors[level] || "bg-gray-100 text-gray-700";
  };

  // Export CSV
  const exportCSV = () => {
    if (responses.length === 0) {
      toast.error("لا توجد بيانات للتصدير");
      return;
    }
    const BOM = "\uFEFF";
    const headers = ["الاسم", "الصف", "الفصل", "نمط التعلم", "النمط السلوكي", "مستوى الدعم", "تاريخ التقديم"];
    const rows = responses.map((r) => [
      r.studentName,
      getGradeName(r.grade),
      r.classNumber,
      getLearningStyleLabel(r.learningStyle),
      getBehavioralLabel(r.behavioralPattern),
      getSupportLabel(r.supportLevel),
      new Date(r.submittedAt).toLocaleDateString("ar-SA"),
    ]);
    const csvContent = BOM + [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `نتائج_استبيان_أنماط_التعلم_${new Date().toLocaleDateString("ar-SA")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("تم تصدير الملف بنجاح");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!password.trim()) {
      setLoginError("يرجى إدخال الرقم السري");
      return;
    }
    loginMutation.mutate({ password });
  };

  // Loading state
  if (verifyQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">جارٍ التحقق من الصلاحيات...</p>
        </div>
      </div>
    );
  }

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-emerald-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-md w-full mx-4 border-border/60 shadow-xl">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="w-20 h-20 rounded-2xl hero-gradient flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <Lock className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-card-foreground mb-2">لوحة تحكم المعلمة</h1>
                <p className="text-sm text-muted-foreground">المتوسطة العشرون - الدمام</p>
                <Separator className="my-4" />
                <p className="text-muted-foreground text-sm">
                  يرجى إدخال الرقم السري للوصول إلى لوحة التحكم
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-bold text-card-foreground">
                    الرقم السري
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setLoginError(""); }}
                      placeholder="أدخلي الرقم السري"
                      className="pl-10 py-6 text-base rounded-xl border-border/80 focus:border-primary"
                      dir="ltr"
                      autoComplete="off"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-card-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                  >
                    <p className="text-destructive text-sm text-center font-medium">{loginError}</p>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full py-6 text-lg font-bold rounded-xl hero-gradient hover:opacity-90 transition-opacity"
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin ml-2" />
                      جارٍ التحقق...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5 ml-2" />
                      دخول
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <Button
                  variant="ghost"
                  onClick={() => navigate("/")}
                  className="text-muted-foreground hover:text-card-foreground"
                >
                  <Home className="w-4 h-4 ml-1" />
                  العودة للرئيسية
                </Button>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground mt-4">
            تصميم: سارة ماجد القحطاني
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background print:bg-white">
      {/* Header */}
      <header className="hero-gradient text-white py-5 print:hidden">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-7 h-7" />
              <div>
                <h1 className="text-lg font-bold">لوحة تحكم المعلمة</h1>
                <p className="text-white/70 text-xs">المتوسطة العشرون - الدمام</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/")}
                className="text-white/80 hover:text-white hover:bg-white/15"
              >
                <Home className="w-4 h-4 ml-1" />
                الرئيسية
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => logoutMutation.mutate()}
                className="text-white/80 hover:text-white hover:bg-white/15"
              >
                <LogOut className="w-4 h-4 ml-1" />
                خروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Print Header */}
      <div className="hidden print:block text-center py-6 border-b">
        <h1 className="text-2xl font-bold">المتوسطة العشرون - الدمام</h1>
        <h2 className="text-lg mt-1">تقرير نتائج استبيان أنماط التعلم</h2>
        <p className="text-sm text-gray-500 mt-1">تاريخ التقرير: {new Date().toLocaleDateString("ar-SA")}</p>
      </div>

      <main className="container py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Users, label: "إجمالي الطالبات", value: summary?.total || 0, color: "text-primary" },
            { icon: BookOpen, label: "الأول المتوسط", value: summary?.byGrade?.["1"] || 0, color: "text-indigo-600" },
            { icon: BookOpen, label: "الثاني المتوسط", value: summary?.byGrade?.["2"] || 0, color: "text-blue-600" },
            { icon: BookOpen, label: "الثالث المتوسط", value: summary?.byGrade?.["3"] || 0, color: "text-teal-600" },
          ].map((item, i) => (
            <Card key={i} className="border-border/60">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-xl font-bold text-card-foreground">{item.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="border-border/60 mb-6 print:hidden">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-bold text-card-foreground">تصفية النتائج:</span>
              </div>
              <Select value={gradeFilter} onValueChange={setGradeFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="جميع الصفوف" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>جميع الصفوف</SelectItem>
                  {GRADES.map((g) => (
                    <SelectItem key={g.value} value={g.value}>{g.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="جميع الفصول" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>جميع الفصول</SelectItem>
                  {CLASSES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>الفصل {c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-2 mr-auto">
                <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5">
                  <Download className="w-4 h-4" />
                  تصدير CSV
                </Button>
                <Button variant="outline" size="sm" onClick={handlePrint} className="gap-1.5">
                  <Printer className="w-4 h-4" />
                  طباعة
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="print:hidden">
          <TabsList className="mb-4 bg-muted/50">
            <TabsTrigger value="results" className="gap-1.5">
              <Table2 className="w-4 h-4" />
              النتائج
            </TabsTrigger>
            <TabsTrigger value="charts" className="gap-1.5">
              <PieChart className="w-4 h-4" />
              المخططات
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="gap-1.5">
              <FileText className="w-4 h-4" />
              التوصيات
            </TabsTrigger>
          </TabsList>

          {/* Results Table Tab */}
          <TabsContent value="results">
            <Card className="border-border/60">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Table2 className="w-5 h-5 text-primary" />
                  جدول نتائج الطالبات
                  <Badge variant="secondary" className="mr-2">{responses.length} طالبة</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {responsesQuery.isLoading ? (
                  <div className="text-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
                    <p className="text-muted-foreground">جارٍ تحميل البيانات...</p>
                  </div>
                ) : responses.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground">لا توجد نتائج بعد</p>
                    <p className="text-xs text-muted-foreground mt-1">ستظهر النتائج هنا بعد تعبئة الاستبيان من قبل الطالبات</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border bg-muted/30">
                          <th className="text-right p-3 font-bold text-muted-foreground">#</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">اسم الطالبة</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">الصف</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">الفصل</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">نمط التعلم</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">النمط السلوكي</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">مستوى الدعم</th>
                          <th className="text-right p-3 font-bold text-muted-foreground">التاريخ</th>
                          <th className="text-right p-3 font-bold text-muted-foreground print:hidden">إجراء</th>
                        </tr>
                      </thead>
                      <tbody>
                        {responses.map((r, i) => (
                          <tr key={r.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                            <td className="p-3 text-muted-foreground">{i + 1}</td>
                            <td className="p-3 font-medium text-card-foreground">{r.studentName}</td>
                            <td className="p-3">{getGradeName(r.grade)}</td>
                            <td className="p-3">{r.classNumber}</td>
                            <td className="p-3">
                              <Badge variant="secondary" className={getLearningStyleColor(r.learningStyle)}>
                                {getLearningStyleLabel(r.learningStyle)}
                              </Badge>
                            </td>
                            <td className="p-3">
                              <Badge variant="secondary" className={getBehavioralColor(r.behavioralPattern)}>
                                {getBehavioralLabel(r.behavioralPattern)}
                              </Badge>
                            </td>
                            <td className="p-3">
                              <Badge variant="secondary" className={getSupportColor(r.supportLevel)}>
                                {getSupportLabel(r.supportLevel)}
                              </Badge>
                            </td>
                            <td className="p-3 text-muted-foreground text-xs">
                              {new Date(r.submittedAt).toLocaleDateString("ar-SA")}
                            </td>
                            <td className="p-3 print:hidden">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  if (confirm("هل أنتِ متأكدة من حذف هذه الاستجابة؟")) {
                                    deleteMutation.mutate({ id: r.id });
                                  }
                                }}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8 p-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Charts Tab */}
          <TabsContent value="charts">
            <div className="space-y-6">
              {/* Learning Style Distribution per Class - Bar Chart */}
              <Card className="border-border/60">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    توزيع أنماط التعلم حسب الفصل
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {perClassBarData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={perClassBarData} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="class" tick={{ fontSize: 13, fontFamily: "Tajawal" }} />
                        <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                        <Tooltip contentStyle={{ fontFamily: "Tajawal", direction: "rtl", borderRadius: "8px" }} />
                        <Legend wrapperStyle={{ fontFamily: "Tajawal", direction: "rtl" }} />
                        <Bar dataKey="بصري" fill={LEARNING_STYLES.visual.color} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="سمعي" fill={LEARNING_STYLES.auditory.color} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="حركي" fill={LEARNING_STYLES.kinesthetic.color} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">لا توجد بيانات كافية لعرض المخطط</div>
                  )}
                </CardContent>
              </Card>

              {/* Pie Charts Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Learning Styles Pie */}
                <Card className="border-border/60">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      أنماط التعلم
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {responses.length > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <RechartsPieChart>
                          <Pie data={learningStyleChartData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {learningStyleChartData.map((entry, index) => (
                              <Cell key={index} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ fontFamily: "Tajawal", direction: "rtl", borderRadius: "8px" }} />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground text-sm">لا توجد بيانات</div>
                    )}
                  </CardContent>
                </Card>

                {/* Behavioral Patterns Pie */}
                <Card className="border-border/60">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      أنماط السلوك
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {responses.length > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <RechartsPieChart>
                          <Pie data={behavioralChartData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {behavioralChartData.map((entry, index) => (
                              <Cell key={index} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ fontFamily: "Tajawal", direction: "rtl", borderRadius: "8px" }} />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground text-sm">لا توجد بيانات</div>
                    )}
                  </CardContent>
                </Card>

                {/* Support Levels Pie */}
                <Card className="border-border/60">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-600" />
                      مستويات الدعم
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {responses.length > 0 ? (
                      <ResponsiveContainer width="100%" height={250}>
                        <RechartsPieChart>
                          <Pie data={supportChartData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                            {supportChartData.map((entry, index) => (
                              <Cell key={index} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ fontFamily: "Tajawal", direction: "rtl", borderRadius: "8px" }} />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground text-sm">لا توجد بيانات</div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations">
            <div className="space-y-6">
              {/* Summary Stats */}
              {summary && (
                <Card className="border-border/60">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      ملخص عام بعدد الطالبات في كل نمط
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="text-sm font-bold text-card-foreground mb-3 flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-indigo-600" />
                          أنماط التعلم
                        </h4>
                        <div className="space-y-2">
                          {Object.entries(summary.byLearningStyle).map(([key, count]) => (
                            <div key={key} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                              <Badge variant="secondary" className={getLearningStyleColor(key)}>
                                {getLearningStyleLabel(key)}
                              </Badge>
                              <span className="font-bold text-card-foreground">{count} طالبة</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-card-foreground mb-3 flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-600" />
                          أنماط السلوك
                        </h4>
                        <div className="space-y-2">
                          {Object.entries(summary.byBehavioralPattern).map(([key, count]) => (
                            <div key={key} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                              <Badge variant="secondary" className={getBehavioralColor(key)}>
                                {getBehavioralLabel(key)}
                              </Badge>
                              <span className="font-bold text-card-foreground">{count} طالبة</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-card-foreground mb-3 flex items-center gap-2">
                          <Award className="w-4 h-4 text-teal-600" />
                          مستويات الدعم
                        </h4>
                        <div className="space-y-2">
                          {Object.entries(summary.bySupportLevel).map(([key, count]) => (
                            <div key={key} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                              <Badge variant="secondary" className={getSupportColor(key)}>
                                {getSupportLabel(key)}
                              </Badge>
                              <span className="font-bold text-card-foreground">{count} طالبة</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Educational Recommendations */}
              <Card className="border-border/60">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-amber-500" />
                    التوصيات التربوية لكل فئة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-base font-bold text-card-foreground mb-4 pb-2 border-b border-border">
                        توصيات حسب أنماط التعلم
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {(["visual", "auditory", "kinesthetic"] as const).map((key) => {
                          const rec = EDUCATIONAL_RECOMMENDATIONS[key];
                          return (
                            <div key={key} className="p-4 rounded-xl bg-muted/30 border border-border/40">
                              <Badge variant="secondary" className={`${getLearningStyleColor(key)} mb-3`}>
                                {getLearningStyleLabel(key)}
                              </Badge>
                              <ul className="space-y-2">
                                {rec.recommendations.map((r, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                    <ArrowRight className="w-3 h-3 mt-0.5 text-primary shrink-0" />
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-base font-bold text-card-foreground mb-4 pb-2 border-b border-border">
                        توصيات حسب أنماط السلوك
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(["initiative", "shy", "distracted", "leadership"] as const).map((key) => {
                          const rec = EDUCATIONAL_RECOMMENDATIONS[key];
                          return (
                            <div key={key} className="p-4 rounded-xl bg-muted/30 border border-border/40">
                              <Badge variant="secondary" className={`${getBehavioralColor(key)} mb-3`}>
                                {getBehavioralLabel(key)}
                              </Badge>
                              <ul className="space-y-2">
                                {rec.recommendations.map((r, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                    <ArrowRight className="w-3 h-3 mt-0.5 text-primary shrink-0" />
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-base font-bold text-card-foreground mb-4 pb-2 border-b border-border">
                        توصيات حسب مستوى الدعم
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {(["needs_support", "average", "advanced"] as const).map((key) => {
                          const rec = EDUCATIONAL_RECOMMENDATIONS[key];
                          return (
                            <div key={key} className="p-4 rounded-xl bg-muted/30 border border-border/40">
                              <Badge variant="secondary" className={`${getSupportColor(key)} mb-3`}>
                                {getSupportLabel(key)}
                              </Badge>
                              <ul className="space-y-2">
                                {rec.recommendations.map((r, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                    <ArrowRight className="w-3 h-3 mt-0.5 text-primary shrink-0" />
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Print-only full table */}
        <div className="hidden print:block mt-6">
          <h3 className="text-lg font-bold mb-4">جدول نتائج الطالبات</h3>
          <table className="w-full text-sm border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2 text-right">#</th>
                <th className="border border-gray-300 p-2 text-right">اسم الطالبة</th>
                <th className="border border-gray-300 p-2 text-right">الصف</th>
                <th className="border border-gray-300 p-2 text-right">الفصل</th>
                <th className="border border-gray-300 p-2 text-right">نمط التعلم</th>
                <th className="border border-gray-300 p-2 text-right">النمط السلوكي</th>
                <th className="border border-gray-300 p-2 text-right">مستوى الدعم</th>
              </tr>
            </thead>
            <tbody>
              {responses.map((r, i) => (
                <tr key={r.id}>
                  <td className="border border-gray-300 p-2">{i + 1}</td>
                  <td className="border border-gray-300 p-2">{r.studentName}</td>
                  <td className="border border-gray-300 p-2">{getGradeName(r.grade)}</td>
                  <td className="border border-gray-300 p-2">{r.classNumber}</td>
                  <td className="border border-gray-300 p-2">{getLearningStyleLabel(r.learningStyle)}</td>
                  <td className="border border-gray-300 p-2">{getBehavioralLabel(r.behavioralPattern)}</td>
                  <td className="border border-gray-300 p-2">{getSupportLabel(r.supportLevel)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8 text-center text-xs text-gray-500">
            <p>المتوسطة العشرون - الدمام | تصميم: سارة ماجد القحطاني</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 mt-8 print:hidden">
        <div className="container text-center">
          <p className="text-muted-foreground text-xs">
            المتوسطة العشرون - الدمام | تصميم: سارة ماجد القحطاني
          </p>
        </div>
      </footer>
    </div>
  );
}
