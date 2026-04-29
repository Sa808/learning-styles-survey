// Survey questions and classification logic shared between client and server

export interface SurveyQuestion {
  id: string;
  text: string;
  category: 'learning_style' | 'behavioral_pattern' | 'support_level';
  options: {
    text: string;
    value: string;
    scores: {
      visual?: number;
      auditory?: number;
      kinesthetic?: number;
      initiative?: number;
      shy?: number;
      distracted?: number;
      leadership?: number;
      needs_support?: number;
      average?: number;
      advanced?: number;
    };
  }[];
}

export const GRADES = [
  { value: '1', label: 'الأول المتوسط' },
  { value: '2', label: 'الثاني المتوسط' },
  { value: '3', label: 'الثالث المتوسط' },
] as const;

export const CLASSES = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
  { value: '6', label: '6' },
] as const;

export const LEARNING_STYLES = {
  visual: { label: 'بصري', color: '#6366f1', description: 'تتعلم بشكل أفضل من خلال الصور والرسوم البيانية والخرائط الذهنية' },
  auditory: { label: 'سمعي', color: '#f59e0b', description: 'تتعلم بشكل أفضل من خلال الاستماع والمناقشة والشرح الصوتي' },
  kinesthetic: { label: 'حركي', color: '#10b981', description: 'تتعلم بشكل أفضل من خلال التجربة العملية والنشاط الحركي' },
} as const;

export const BEHAVIORAL_PATTERNS = {
  initiative: { label: 'مبادرة', color: '#3b82f6', description: 'تبادر بالمشاركة وطرح الأسئلة والأفكار' },
  shy: { label: 'خجولة', color: '#a855f7', description: 'تفضل العمل الفردي وتتردد في المشاركة أمام الآخرين' },
  distracted: { label: 'مشتتة', color: '#ef4444', description: 'تواجه صعوبة في التركيز لفترات طويلة' },
  leadership: { label: 'قيادية', color: '#0ea5e9', description: 'تتميز بقدرتها على قيادة المجموعات وتنظيم العمل' },
} as const;

export const SUPPORT_LEVELS = {
  needs_support: { label: 'تحتاج دعم', color: '#ef4444', description: 'تحتاج إلى متابعة ودعم إضافي في التعلم' },
  average: { label: 'متوسطة', color: '#f59e0b', description: 'مستوى أداء متوسط مع إمكانية التطوير' },
  advanced: { label: 'متقدمة', color: '#10b981', description: 'مستوى أداء عالٍ وقدرة على التعلم المستقل' },
} as const;

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  // Learning Style Questions (8 questions)
  {
    id: 'ls1',
    text: 'عندما تدرسين مادة جديدة، ما الطريقة التي تفضلينها؟',
    category: 'learning_style',
    options: [
      { text: 'أفضّل قراءة الكتاب ومشاهدة الصور والرسوم التوضيحية', value: 'a', scores: { visual: 3 } },
      { text: 'أفضّل الاستماع لشرح المعلمة أو تسجيل صوتي', value: 'b', scores: { auditory: 3 } },
      { text: 'أفضّل التجربة العملية والتطبيق بنفسي', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls2',
    text: 'كيف تتذكرين المعلومات بشكل أفضل؟',
    category: 'learning_style',
    options: [
      { text: 'أتذكر ما رأيته من صور وألوان ورسومات', value: 'a', scores: { visual: 3 } },
      { text: 'أتذكر ما سمعته من شرح ومناقشات', value: 'b', scores: { auditory: 3 } },
      { text: 'أتذكر ما قمت بتجربته وتطبيقه عملياً', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls3',
    text: 'عند المذاكرة للاختبار، ماذا تفعلين عادةً؟',
    category: 'learning_style',
    options: [
      { text: 'أرسم خرائط ذهنية وأستخدم الألوان والتلخيصات المرئية', value: 'a', scores: { visual: 3 } },
      { text: 'أقرأ بصوت عالٍ أو أشرح المادة لشخص آخر', value: 'b', scores: { auditory: 3 } },
      { text: 'أكتب الملاحظات عدة مرات أو أمشي أثناء المذاكرة', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls4',
    text: 'ما نوع الأنشطة الصفية التي تستمتعين بها أكثر؟',
    category: 'learning_style',
    options: [
      { text: 'مشاهدة فيديوهات تعليمية وعروض تقديمية', value: 'a', scores: { visual: 3 } },
      { text: 'المناقشات الجماعية والاستماع للقصص', value: 'b', scores: { auditory: 3 } },
      { text: 'التجارب المعملية والأنشطة اليدوية', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls5',
    text: 'عندما تحتاجين لتعلم مهارة جديدة، تفضلين:',
    category: 'learning_style',
    options: [
      { text: 'مشاهدة شخص آخر يقوم بها أولاً', value: 'a', scores: { visual: 3 } },
      { text: 'الاستماع لتعليمات شفهية مفصلة', value: 'b', scores: { auditory: 3 } },
      { text: 'المحاولة مباشرة والتعلم من الأخطاء', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls6',
    text: 'في أوقات الفراغ، ما النشاط الذي تميلين إليه؟',
    category: 'learning_style',
    options: [
      { text: 'الرسم أو تصفح الصور أو مشاهدة الفيديوهات', value: 'a', scores: { visual: 3 } },
      { text: 'الاستماع للموسيقى أو البودكاست أو التحدث مع الصديقات', value: 'b', scores: { auditory: 3 } },
      { text: 'ممارسة الرياضة أو الأعمال اليدوية', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls7',
    text: 'عندما تشرح المعلمة درساً، ما الذي يساعدك أكثر على الفهم؟',
    category: 'learning_style',
    options: [
      { text: 'الرسومات والمخططات على السبورة', value: 'a', scores: { visual: 3 } },
      { text: 'أسلوب المعلمة في الشرح الصوتي والأمثلة', value: 'b', scores: { auditory: 3 } },
      { text: 'عندما أجرب بنفسي أو أشارك في نشاط عملي', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },
  {
    id: 'ls8',
    text: 'كيف تفضلين تقديم مشروع دراسي؟',
    category: 'learning_style',
    options: [
      { text: 'عرض تقديمي بالصور والرسوم البيانية', value: 'a', scores: { visual: 3 } },
      { text: 'عرض شفهي أو تسجيل صوتي', value: 'b', scores: { auditory: 3 } },
      { text: 'نموذج عملي أو تجربة حية', value: 'c', scores: { kinesthetic: 3 } },
    ],
  },

  // Behavioral Pattern Questions (6 questions)
  {
    id: 'bp1',
    text: 'عندما تطرح المعلمة سؤالاً في الصف، ماذا تفعلين عادةً؟',
    category: 'behavioral_pattern',
    options: [
      { text: 'أرفع يدي فوراً للإجابة', value: 'a', scores: { initiative: 3 } },
      { text: 'أعرف الإجابة لكن أتردد في المشاركة', value: 'b', scores: { shy: 3 } },
      { text: 'أنشغل بشيء آخر ولا أنتبه للسؤال', value: 'c', scores: { distracted: 3 } },
      { text: 'أشجع زميلاتي على المشاركة وأنظم النقاش', value: 'd', scores: { leadership: 3 } },
    ],
  },
  {
    id: 'bp2',
    text: 'في العمل الجماعي، ما دورك المعتاد؟',
    category: 'behavioral_pattern',
    options: [
      { text: 'أبدأ بطرح الأفكار والمقترحات', value: 'a', scores: { initiative: 3 } },
      { text: 'أنتظر حتى يُطلب مني المشاركة', value: 'b', scores: { shy: 3 } },
      { text: 'أجد صعوبة في التركيز مع المجموعة', value: 'c', scores: { distracted: 3 } },
      { text: 'أتولى تنظيم العمل وتوزيع المهام', value: 'd', scores: { leadership: 3 } },
    ],
  },
  {
    id: 'bp3',
    text: 'كيف تتصرفين عندما لا تفهمين جزءاً من الدرس؟',
    category: 'behavioral_pattern',
    options: [
      { text: 'أسأل المعلمة مباشرة دون تردد', value: 'a', scores: { initiative: 3 } },
      { text: 'أحاول الفهم بنفسي ولا أسأل أمام الجميع', value: 'b', scores: { shy: 3 } },
      { text: 'أتجاهل الموضوع وأنتقل لشيء آخر', value: 'c', scores: { distracted: 3 } },
      { text: 'أساعد زميلاتي أيضاً في فهم الجزء الصعب', value: 'd', scores: { leadership: 3 } },
    ],
  },
  {
    id: 'bp4',
    text: 'أثناء الحصة الدراسية، كيف يكون تركيزك عادةً؟',
    category: 'behavioral_pattern',
    options: [
      { text: 'أركز جيداً وأشارك بفعالية', value: 'a', scores: { initiative: 3 } },
      { text: 'أركز لكن لا أشارك كثيراً', value: 'b', scores: { shy: 3 } },
      { text: 'أفقد التركيز بسهولة وأحتاج تذكيراً', value: 'c', scores: { distracted: 3 } },
      { text: 'أركز وأساعد من حولي على التركيز أيضاً', value: 'd', scores: { leadership: 3 } },
    ],
  },
  {
    id: 'bp5',
    text: 'عندما يكون هناك نشاط جديد في الصف:',
    category: 'behavioral_pattern',
    options: [
      { text: 'أكون أول من يتطوع للمشاركة', value: 'a', scores: { initiative: 3 } },
      { text: 'أفضل المشاهدة أولاً ثم المشاركة لاحقاً', value: 'b', scores: { shy: 3 } },
      { text: 'أجد صعوبة في الانتباه لتفاصيل النشاط', value: 'c', scores: { distracted: 3 } },
      { text: 'أساعد في تنظيم النشاط وتوجيه الزميلات', value: 'd', scores: { leadership: 3 } },
    ],
  },
  {
    id: 'bp6',
    text: 'كيف تصفين نفسك في البيئة الدراسية؟',
    category: 'behavioral_pattern',
    options: [
      { text: 'نشيطة ومتحمسة دائماً للتعلم', value: 'a', scores: { initiative: 3 } },
      { text: 'هادئة وأفضل العمل بصمت', value: 'b', scores: { shy: 3 } },
      { text: 'أحتاج تحفيزاً مستمراً للبقاء منتبهة', value: 'c', scores: { distracted: 3 } },
      { text: 'أحب مساعدة الآخرين وتنظيم الأمور', value: 'd', scores: { leadership: 3 } },
    ],
  },

  // Support Level Questions (6 questions)
  {
    id: 'sl1',
    text: 'كيف تقيّمين مستواك الدراسي بشكل عام؟',
    category: 'support_level',
    options: [
      { text: 'أواجه صعوبات في أغلب المواد وأحتاج مساعدة', value: 'a', scores: { needs_support: 3 } },
      { text: 'مستواي متوسط وأحتاج جهداً للتحسن', value: 'b', scores: { average: 3 } },
      { text: 'مستواي جيد وأستطيع التعلم بسرعة', value: 'c', scores: { advanced: 3 } },
    ],
  },
  {
    id: 'sl2',
    text: 'عندما تواجهين واجباً صعباً:',
    category: 'support_level',
    options: [
      { text: 'أشعر بالإحباط وأحتاج مساعدة لإكماله', value: 'a', scores: { needs_support: 3 } },
      { text: 'أحاول حله بنفسي لكن قد أحتاج بعض التوجيه', value: 'b', scores: { average: 3 } },
      { text: 'أستمتع بالتحدي وأبحث عن الحل بنفسي', value: 'c', scores: { advanced: 3 } },
    ],
  },
  {
    id: 'sl3',
    text: 'كيف تتعاملين مع المواد الدراسية الجديدة؟',
    category: 'support_level',
    options: [
      { text: 'أحتاج وقتاً طويلاً وشرحاً متكرراً لفهمها', value: 'a', scores: { needs_support: 3 } },
      { text: 'أفهمها بعد شرح أو شرحين', value: 'b', scores: { average: 3 } },
      { text: 'أفهمها بسرعة وأبحث عن معلومات إضافية', value: 'c', scores: { advanced: 3 } },
    ],
  },
  {
    id: 'sl4',
    text: 'ما شعورك تجاه الاختبارات؟',
    category: 'support_level',
    options: [
      { text: 'أشعر بالقلق الشديد وأخاف من الفشل', value: 'a', scores: { needs_support: 3 } },
      { text: 'أشعر ببعض التوتر لكن أستعد جيداً', value: 'b', scores: { average: 3 } },
      { text: 'أشعر بالثقة وأعرف كيف أستعد بفعالية', value: 'c', scores: { advanced: 3 } },
    ],
  },
  {
    id: 'sl5',
    text: 'هل تستطيعين تنظيم وقت دراستك بنفسك؟',
    category: 'support_level',
    options: [
      { text: 'لا، أحتاج من يساعدني في التنظيم', value: 'a', scores: { needs_support: 3 } },
      { text: 'أحياناً أنظم وقتي وأحياناً أحتاج تذكيراً', value: 'b', scores: { average: 3 } },
      { text: 'نعم، لدي جدول واضح وألتزم به', value: 'c', scores: { advanced: 3 } },
    ],
  },
  {
    id: 'sl6',
    text: 'عندما تحصلين على درجة منخفضة:',
    category: 'support_level',
    options: [
      { text: 'أشعر بالإحباط ولا أعرف كيف أتحسن', value: 'a', scores: { needs_support: 3 } },
      { text: 'أحاول معرفة أخطائي وتصحيحها', value: 'b', scores: { average: 3 } },
      { text: 'أحلل أخطائي وأضع خطة واضحة للتحسين', value: 'c', scores: { advanced: 3 } },
    ],
  },
];

export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic';
export type BehavioralPattern = 'initiative' | 'shy' | 'distracted' | 'leadership';
export type SupportLevel = 'needs_support' | 'average' | 'advanced';

export interface ClassificationResult {
  learningStyle: LearningStyle;
  behavioralPattern: BehavioralPattern;
  supportLevel: SupportLevel;
  scores: {
    learningStyles: Record<string, number>;
    behavioralPatterns: Record<string, number>;
    supportLevels: Record<string, number>;
  };
}

export function classifyStudent(answers: Record<string, string>): ClassificationResult {
  const learningScores = { visual: 0, auditory: 0, kinesthetic: 0 };
  const behavioralScores = { initiative: 0, shy: 0, distracted: 0, leadership: 0 };
  const supportScores = { needs_support: 0, average: 0, advanced: 0 };

  for (const question of SURVEY_QUESTIONS) {
    const answer = answers[question.id];
    if (!answer) continue;

    const selectedOption = question.options.find(o => o.value === answer);
    if (!selectedOption) continue;

    const scores = selectedOption.scores;

    // Accumulate learning style scores
    if (scores.visual) learningScores.visual += scores.visual;
    if (scores.auditory) learningScores.auditory += scores.auditory;
    if (scores.kinesthetic) learningScores.kinesthetic += scores.kinesthetic;

    // Accumulate behavioral pattern scores
    if (scores.initiative) behavioralScores.initiative += scores.initiative;
    if (scores.shy) behavioralScores.shy += scores.shy;
    if (scores.distracted) behavioralScores.distracted += scores.distracted;
    if (scores.leadership) behavioralScores.leadership += scores.leadership;

    // Accumulate support level scores
    if (scores.needs_support) supportScores.needs_support += scores.needs_support;
    if (scores.average) supportScores.average += scores.average;
    if (scores.advanced) supportScores.advanced += scores.advanced;
  }

  // Determine dominant learning style
  const learningStyle = (Object.entries(learningScores) as [LearningStyle, number][])
    .sort((a, b) => b[1] - a[1])[0][0];

  // Determine dominant behavioral pattern
  const behavioralPattern = (Object.entries(behavioralScores) as [BehavioralPattern, number][])
    .sort((a, b) => b[1] - a[1])[0][0];

  // Determine support level
  const supportLevel = (Object.entries(supportScores) as [SupportLevel, number][])
    .sort((a, b) => b[1] - a[1])[0][0];

  return {
    learningStyle,
    behavioralPattern,
    supportLevel,
    scores: {
      learningStyles: learningScores,
      behavioralPatterns: behavioralScores,
      supportLevels: supportScores,
    },
  };
}

export const EDUCATIONAL_RECOMMENDATIONS: Record<string, { title: string; recommendations: string[] }> = {
  // Learning Styles
  visual: {
    title: 'توصيات للمتعلمة البصرية',
    recommendations: [
      'استخدام الخرائط الذهنية والرسوم البيانية في الشرح',
      'توفير مواد تعليمية مرئية مثل الفيديوهات والصور',
      'تشجيع استخدام الألوان في تنظيم الملاحظات',
      'استخدام السبورة بشكل مكثف مع الرسومات التوضيحية',
      'تكليفها بإعداد عروض تقديمية مرئية',
    ],
  },
  auditory: {
    title: 'توصيات للمتعلمة السمعية',
    recommendations: [
      'إتاحة فرص المناقشة والحوار في الصف',
      'استخدام التسجيلات الصوتية كمراجع تعليمية',
      'تشجيعها على القراءة بصوت عالٍ',
      'استخدام الأناشيد والقوافي لتثبيت المعلومات',
      'تكليفها بشرح الدروس لزميلاتها',
    ],
  },
  kinesthetic: {
    title: 'توصيات للمتعلمة الحركية',
    recommendations: [
      'توفير أنشطة عملية وتجارب معملية',
      'السماح بالحركة أثناء التعلم',
      'استخدام الألعاب التعليمية والنماذج المجسمة',
      'تكليفها بمشاريع تطبيقية عملية',
      'تقسيم الحصة إلى فترات قصيرة مع أنشطة متنوعة',
    ],
  },
  // Behavioral Patterns
  initiative: {
    title: 'توصيات للطالبة المبادرة',
    recommendations: [
      'تعزيز سلوك المبادرة وتقديرها أمام الصف',
      'تكليفها بأدوار قيادية في الأنشطة',
      'توجيه طاقتها نحو مشاريع إبداعية',
      'إشراكها في مساعدة زميلاتها',
    ],
  },
  shy: {
    title: 'توصيات للطالبة الخجولة',
    recommendations: [
      'توفير بيئة آمنة وداعمة للمشاركة',
      'البدء بمهام فردية ثم التدرج للعمل الجماعي',
      'تشجيعها بلطف دون ضغط أمام الآخرين',
      'تكليفها بمهام تبني ثقتها تدريجياً',
    ],
  },
  distracted: {
    title: 'توصيات للطالبة المشتتة',
    recommendations: [
      'تقسيم المهام إلى أجزاء صغيرة ومحددة',
      'استخدام التنبيهات والتذكيرات البصرية',
      'إجلاسها في مقدمة الصف بعيداً عن المشتتات',
      'تنويع الأنشطة وتقصير فترات الشرح',
      'استخدام التعزيز الإيجابي عند التركيز',
    ],
  },
  leadership: {
    title: 'توصيات للطالبة القيادية',
    recommendations: [
      'تكليفها بإدارة المجموعات والأنشطة الصفية',
      'تطوير مهاراتها القيادية من خلال مشاريع خاصة',
      'إشراكها في حل النزاعات بين الزميلات',
      'تدريبها على التفويض والعمل التشاركي',
    ],
  },
  // Support Levels
  needs_support: {
    title: 'توصيات للطالبة التي تحتاج دعم',
    recommendations: [
      'توفير دروس تقوية إضافية',
      'تبسيط المحتوى وتقديمه بطرق متعددة',
      'المتابعة المستمرة والتواصل مع ولي الأمر',
      'استخدام التعزيز الإيجابي لبناء الثقة',
      'تكليفها بمهام تناسب مستواها مع رفعها تدريجياً',
    ],
  },
  average: {
    title: 'توصيات للطالبة المتوسطة',
    recommendations: [
      'تقديم تحديات تدريجية لرفع المستوى',
      'تشجيع التعلم الذاتي والبحث',
      'توفير فرص للتميز في مجالات القوة',
      'المتابعة الدورية لضمان عدم التراجع',
    ],
  },
  advanced: {
    title: 'توصيات للطالبة المتقدمة',
    recommendations: [
      'تقديم مهام إثرائية وتحديات متقدمة',
      'إشراكها في مساعدة زميلاتها (تعلم الأقران)',
      'تشجيعها على المشاركة في المسابقات والأولمبيادات',
      'توفير مصادر تعلم إضافية ومتقدمة',
    ],
  },
};
