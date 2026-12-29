/* ============================================================================
   Achievement World – عالم الإنجاز
   Modular Vanilla JavaScript Application Engine
   Features: RTL/LTR i18n · XP & Levels · Daily Challenges · 20 Auto-Unlock Badges
             LocalStorage Persistence · Export/Import · Audio FX · Confetti
   ============================================================================ */

(() => {
  'use strict';

  const STORAGE_KEY = 'achievement_world_state_v1';
  const RADIAL_CIRCUMFERENCE = 2 * Math.PI * 76; // 477.52

  /* --------------------------------------------------------------------------
     1. Translations Dictionary (AR / EN)
     -------------------------------------------------------------------------- */
  const I18N = {
    ar: {
      'app.title': 'عالم الإنجاز',
      'app.subtitle': 'Achievement World',
      'nav.overview': 'لوحة التحكم',
      'nav.challenges': 'التحديات اليومية',
      'nav.badges': 'معرض الأوسمة',
      'nav.activity': 'سجل النشاط',
      'nav.settings': 'الملف والإعدادات',
      'nav.shortOverview': 'الرئيسية',
      'nav.shortChallenges': 'التحديات',
      'nav.shortBadges': 'الأوسمة',
      'nav.shortProfile': 'حسابي',
      'overview.heading': 'لوحة التحكم الرئيسية',
      'overview.subheading': 'تابع تقدمك، أنجز تحدياتك اليومية، وافتح الأوسمة النادرة تلقائياً',
      'challenges.heading': 'التحديات اليومية',
      'challenges.subheading': 'أكمل مهامك اليومية لكسب نقاط XP ومضاعفة سلسلة التزامك',
      'badges.heading': 'معرض الأوسمة الشامل',
      'badges.subheading': 'أوسمة برونزية وفضية وذهبية وخاصة تُفتح تلقائياً عند تحقيق شروطها',
      'activity.heading': 'سجل النشاط',
      'activity.subheading': 'تاريخ كامل لجميع نقاط XP والتحديات المكتملة والأوسمة المفتوحة',
      'settings.heading': 'الملف والإعدادات',
      'settings.subheading': 'تحكم في هويتك واللغة والمؤثرات الصوتية والنسخ الاحتياطي',
      'streak.label': 'سلسلة الأيام',
      'level.label': 'المستوى',
      'actions.logAchievement': 'تسجيل إنجاز',
      'actions.viewChallenges': 'استعرض التحديات',
      'actions.viewBadges': 'معرض الأوسمة',
      'actions.seeAll': 'عرض الكل',
      'actions.openGallery': 'افتح المعرض',
      'actions.saveChanges': 'حفظ التغييرات',
      'actions.saveAndEarn': 'حفظ وكسب النقاط',
      'actions.createChallenge': 'إنشاء التحدي',
      'actions.cancel': 'إلغاء',
      'actions.export': 'تصدير',
      'actions.import': 'استيراد',
      'actions.reset': 'إعادة ضبط',
      'actions.confirmReset': 'نعم، أعد الضبط',
      'actions.awesome': 'رائع، متابعة',
      'stats.totalXp': 'إجمالي النقاط',
      'stats.badgesUnlocked': 'الأوسمة المفتوحة',
      'stats.todayChallenges': 'تحديات اليوم',
      'stats.streak': 'سلسلة الالتزام',
      'quickLog.title': 'إنجازات سريعة',
      'quickLog.desc': 'سجّل نشاطاً فورياً لاكتساب نقاط XP والتقدم نحو أوسمة المبرمج والمبدع والعبقري والأسطورة',
      'overview.todayChallenges': 'تحديات اليوم المختارة',
      'overview.recentActivity': 'آخر النشاطات',
      'overview.recentActivityDesc': 'تحديثات XP والأوسمة المفتوحة',
      'overview.specialBadges': 'الأوسمة الخاصة والأسطورية',
      'overview.specialBadgesDesc': 'المبرمج · المبدع · العبقري · الأسطورة',
      'mastery.title': 'توزيع المهارات والإتقان',
      'mastery.desc': 'كل مجال يقودك إلى أوسمته الخاصة',
      'challenges.bannerTitle': 'تحديات اليوم النشطة',
      'challenges.completedLabel': 'مكتملة',
      'challenges.addCustom': 'تحدٍ جديد',
      'challenges.refreshDay': 'تحديث قائمة اليوم',
      'filters.all': 'الكل',
      'filters.unlocked': 'مفتوحة',
      'filters.locked': 'مغلقة',
      'badges.searchPlaceholder': 'ابحث عن وسام...',
      'badges.empty': 'لا توجد أوسمة مطابقة لخيارات البحث الحالية.',
      'activity.title': 'سجل الإنجازات والنشاط الكامل',
      'activity.desc': 'كل نقطة XP وكل تحدٍ مكتمل ووسام مفتوح محفوظ محلياً',
      'settings.profileTitle': 'الملف الشخصي',
      'settings.profileDesc': 'خصّص اسمك وشعارك داخل عالم الإنجاز',
      'settings.displayName': 'الاسم الظاهر',
      'settings.avatarStyle': 'اختر شعار الحساب',
      'settings.preferencesTitle': 'التفضيلات والبيانات',
      'settings.preferencesDesc': 'اللغة، المؤثرات الصوتية، وإدارة النسخ الاحتياطي (LocalStorage)',
      'settings.language': 'اللغة والاتجاه',
      'settings.languageDesc': 'تبديل فوري بين العربية (RTL) والإنجليزية (LTR)',
      'settings.sound': 'المؤثرات الصوتية',
      'settings.soundDesc': 'نغمات خفيفة عند كسب النقاط أو فتح الأوسمة',
      'settings.export': 'تصدير البيانات',
      'settings.exportDesc': 'تنزيل نسخة احتياطية بصيغة JSON',
      'settings.import': 'استيراد البيانات',
      'settings.importDesc': 'استعادة التقدم من ملف JSON',
      'settings.reset': 'إعادة ضبط التقدم',
      'settings.resetDesc': 'مسح جميع النقاط والأوسمة وإعادة البدء من الصفر',
      'settings.resetConfirmTitle': 'تأكيد إعادة الضبط',
      'settings.resetConfirmBody': 'سيتم مسح جميع النقاط والمستويات والأوسمة وسجل النشاط المحفوظ في المتصفح. هل أنت متأكد؟',
      'modals.logTitle': 'تسجيل إنجاز جديد',
      'modals.activityName': 'عنوان الإنجاز',
      'modals.activityPlaceholder': 'مثال: إنهاء ميزة جديدة في مشروعي',
      'modals.category': 'المجال',
      'modals.xpAmount': 'قيمة النقاط XP',
      'modals.newChallengeTitle': 'إضافة تحدٍ يومي مخصص',
      'modals.challengeName': 'عنوان التحدي',
      'modals.challengePlaceholder': 'مثال: حل 3 مسائل برمجية',
      'modals.difficulty': 'الصعوبة والمكافأة',
      'modals.steps': 'عدد الخطوات المطلوبة',
      'cat.all': 'الكل',
      'cat.coding': 'البرمجة',
      'cat.creativity': 'الإبداع',
      'cat.learning': 'التعلم',
      'cat.focus': 'الإنتاجية',
      'diff.easy': 'سهل',
      'diff.medium': 'متوسط',
      'diff.hard': 'صعب',
      'tier.all': 'الكل',
      'tier.bronze': 'برونزي',
      'tier.silver': 'فضي',
      'tier.gold': 'ذهبي',
      'tier.special': 'خاص',
      'tierPlural.bronze': 'الأوسمة البرونزية',
      'tierPlural.silver': 'الأوسمة الفضية',
      'tierPlural.gold': 'الأوسمة الذهبية',
      'tierPlural.special': 'الأوسمة الخاصة',
      'badge.unlocked': 'تم الفتح',
      'badge.locked': 'مغلق',
      'badge.reward': 'مكافأة الفتح',
      'badge.status': 'الحالة',
      'badge.progress': 'التقدم',
      'badge.unlockedAt': 'تاريخ الفتح',
      'badge.condition': 'شرط الفتح',
      'celebration.badge': 'وسام جديد مفتوح!',
      'celebration.level': 'ارتقاء إلى مستوى جديد!',
      'actType.all': 'الكل',
      'actType.xp': 'نقاط XP',
      'actType.challenge': 'تحديات',
      'actType.badge': 'أوسمة',
      'actType.level': 'مستويات',
    },
    en: {
      'app.title': 'Achievement World',
      'app.subtitle': 'عالم الإنجاز',
      'nav.overview': 'Dashboard',
      'nav.challenges': 'Daily Challenges',
      'nav.badges': 'Badges Gallery',
      'nav.activity': 'Activity Log',
      'nav.settings': 'Profile & Settings',
      'nav.shortOverview': 'Home',
      'nav.shortChallenges': 'Daily',
      'nav.shortBadges': 'Badges',
      'nav.shortProfile': 'Profile',
      'overview.heading': 'Main Dashboard',
      'overview.subheading': 'Track your momentum, complete daily challenges, and unlock rare badges automatically',
      'challenges.heading': 'Daily Challenges',
      'challenges.subheading': 'Complete daily missions to earn XP and build your streak',
      'badges.heading': 'Badges Gallery',
      'badges.subheading': 'Bronze, Silver, Gold, and Special badges unlocked automatically as you achieve milestones',
      'activity.heading': 'Activity Log',
      'activity.subheading': 'Complete timeline of XP gains, completed challenges, and unlocked badges',
      'settings.heading': 'Profile & Settings',
      'settings.subheading': 'Customize your identity, language, sound effects, and local backup',
      'streak.label': 'Day Streak',
      'level.label': 'Level',
      'actions.logAchievement': 'Log Achievement',
      'actions.viewChallenges': 'View Challenges',
      'actions.viewBadges': 'Badges Gallery',
      'actions.seeAll': 'See All',
      'actions.openGallery': 'Open Gallery',
      'actions.saveChanges': 'Save Changes',
      'actions.saveAndEarn': 'Save & Earn XP',
      'actions.createChallenge': 'Create Challenge',
      'actions.cancel': 'Cancel',
      'actions.export': 'Export',
      'actions.import': 'Import',
      'actions.reset': 'Reset',
      'actions.confirmReset': 'Yes, Reset All',
      'actions.awesome': 'Awesome, Continue',
      'stats.totalXp': 'Total XP',
      'stats.badgesUnlocked': 'Badges Unlocked',
      'stats.todayChallenges': 'Today’s Challenges',
      'stats.streak': 'Current Streak',
      'quickLog.title': 'Quick Achievements',
      'quickLog.desc': 'Log an instant action to gain XP and advance toward Coder, Creator, Genius, and Legend badges',
      'overview.todayChallenges': 'Today’s Challenges',
      'overview.recentActivity': 'Recent Activity',
      'overview.recentActivityDesc': 'Latest XP events and badge unlocks',
      'overview.specialBadges': 'Special & Legendary Badges',
      'overview.specialBadgesDesc': 'The Coder · The Creator · The Genius · The Legend',
      'mastery.title': 'Skill Mastery Breakdown',
      'mastery.desc': 'Each discipline unlocks its own signature badges',
      'challenges.bannerTitle': 'Active Daily Missions',
      'challenges.completedLabel': 'completed',
      'challenges.addCustom': 'New Challenge',
      'challenges.refreshDay': 'Refresh Today’s Set',
      'filters.all': 'All',
      'filters.unlocked': 'Unlocked',
      'filters.locked': 'Locked',
      'badges.searchPlaceholder': 'Search badges...',
      'badges.empty': 'No badges match your current filters.',
      'activity.title': 'Complete Achievement & Activity Log',
      'activity.desc': 'Every XP boost, completed challenge, and badge unlock saved locally',
      'settings.profileTitle': 'Profile',
      'settings.profileDesc': 'Personalize your name and emblem inside Achievement World',
      'settings.displayName': 'Display Name',
      'settings.avatarStyle': 'Choose Account Emblem',
      'settings.preferencesTitle': 'Preferences & Data',
      'settings.preferencesDesc': 'Language, sound effects, and JSON backups (LocalStorage)',
      'settings.language': 'Language & Direction',
      'settings.languageDesc': 'Instant toggle between Arabic (RTL) and English (LTR)',
      'settings.sound': 'Sound Effects',
      'settings.soundDesc': 'Subtle chimes for XP gains and badge unlocks',
      'settings.export': 'Export Data',
      'settings.exportDesc': 'Download your progress as a JSON backup',
      'settings.import': 'Import Data',
      'settings.importDesc': 'Restore your progress from a JSON file',
      'settings.reset': 'Reset Progress',
      'settings.resetDesc': 'Erase all XP, badges, and logs and start fresh',
      'settings.resetConfirmTitle': 'Confirm Reset',
      'settings.resetConfirmBody': 'This will delete all XP, levels, unlocked badges, and logs stored in your browser. Are you sure?',
      'modals.logTitle': 'Log New Achievement',
      'modals.activityName': 'Achievement Title',
      'modals.activityPlaceholder': 'e.g. Shipped a new feature for my app',
      'modals.category': 'Category',
      'modals.xpAmount': 'XP Reward',
      'modals.newChallengeTitle': 'Add Custom Daily Challenge',
      'modals.challengeName': 'Challenge Title',
      'modals.challengePlaceholder': 'e.g. Solve 3 coding problems',
      'modals.difficulty': 'Difficulty & Reward',
      'modals.steps': 'Required Steps',
      'cat.all': 'All',
      'cat.coding': 'Coding',
      'cat.creativity': 'Creativity',
      'cat.learning': 'Learning',
      'cat.focus': 'Focus',
      'diff.easy': 'Easy',
      'diff.medium': 'Medium',
      'diff.hard': 'Hard',
      'tier.all': 'All',
      'tier.bronze': 'Bronze',
      'tier.silver': 'Silver',
      'tier.gold': 'Gold',
      'tier.special': 'Special',
      'tierPlural.bronze': 'Bronze Badges',
      'tierPlural.silver': 'Silver Badges',
      'tierPlural.gold': 'Gold Badges',
      'tierPlural.special': 'Special Badges',
      'badge.unlocked': 'Unlocked',
      'badge.locked': 'Locked',
      'badge.reward': 'Unlock Bonus',
      'badge.status': 'Status',
      'badge.progress': 'Progress',
      'badge.unlockedAt': 'Unlocked On',
      'badge.condition': 'Requirement',
      'celebration.badge': 'New Badge Unlocked!',
      'celebration.level': 'Level Up!',
      'actType.all': 'All',
      'actType.xp': 'XP',
      'actType.challenge': 'Challenges',
      'actType.badge': 'Badges',
      'actType.level': 'Levels',
    },
  };

  /* --------------------------------------------------------------------------
     2. Ranks, Avatars, Quick Actions & Challenge Templates
     -------------------------------------------------------------------------- */
  const RANKS = [
    { minLevel: 1, ar: 'مستكشف مبتدئ', en: 'Novice Explorer' },
    { minLevel: 2, ar: 'مُنجز طموح', en: 'Rising Achiever' },
    { minLevel: 4, ar: 'صانع أثر', en: 'Momentum Builder' },
    { minLevel: 6, ar: 'خبير متمرس', en: 'Master Strategist' },
    { minLevel: 8, ar: 'عبقري رقمي', en: 'Digital Genius' },
    { minLevel: 10, ar: 'أسطورة الإنجاز', en: 'Achievement Legend' },
  ];

  const AVATARS = [
    { id: 'star', color: '#22d3ee', svg: '<path d="M12 2l2.9 6.1L22 9l-5 4.8 1.2 6.8L12 17.3 5.8 20.6 7 13.8 2 9l7.1-.9L12 2z" fill="currentColor"/>' },
    { id: 'code', color: '#10b981', svg: '<path d="M8.5 7L3 12l5.5 5M15.5 7L21 12l-5.5 5M13.5 5l-3 14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
    { id: 'bolt', color: '#fbbf24', svg: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor"/>' },
    { id: 'crown', color: '#f59e0b', svg: '<path d="M3 18h18l-1.5-9.5-4.5 4L12 6l-3 6.5-4.5-4L3 18z" fill="currentColor"/>' },
    { id: 'compass', color: '#2dd4bf', svg: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><polygon points="16 8 13.8 13.8 8 16 10.2 10.2 16 8" fill="currentColor"/>' },
  ];

  const QUICK_ACTIONS = [
    {
      id: 'qa_code',
      category: 'coding',
      xp: 65,
      color: '#22d3ee',
      bg: 'rgba(34, 211, 238, 0.14)',
      arTitle: 'جلسة برمجة',
      arSub: 'بناء ميزة أو حل مشكلة',
      enTitle: 'Coding Session',
      enSub: 'Build a feature or solve a bug',
      icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    },
    {
      id: 'qa_create',
      category: 'creativity',
      xp: 60,
      color: '#fbbf24',
      bg: 'rgba(251, 191, 36, 0.14)',
      arTitle: 'لمسة إبداعية',
      arSub: 'تصميم، كتابة، أو فكرة جديدة',
      enTitle: 'Creative Spark',
      enSub: 'Design, write, or draft an idea',
      icon: '<path d="M12 2l2.4 7.4L22 12l-7.6 2.6L12 22l-2.4-7.4L2 12l7.6-2.6L12 2z"/>',
    },
    {
      id: 'qa_learn',
      category: 'learning',
      xp: 55,
      color: '#34d399',
      bg: 'rgba(16, 185, 129, 0.14)',
      arTitle: 'تعلّم مهارة',
      arSub: 'قراءة مقال أو درس عملي',
      enTitle: 'Deep Learning',
      enSub: 'Read an article or finish a lesson',
      icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    },
    {
      id: 'qa_focus',
      category: 'focus',
      xp: 50,
      color: '#cbd5e1',
      bg: 'rgba(203, 213, 225, 0.12)',
      arTitle: 'جلسة تركيز',
      arSub: 'إنجاز مهمة دون تشتيت',
      enTitle: 'Focus Sprint',
      enSub: 'Complete one task distraction-free',
      icon: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    },
  ];

  const DAILY_CHALLENGE_POOL = [
    {
      key: 'code_sprint',
      ar: 'كتابة أو مراجعة كود لمدة 30 دقيقة',
      en: 'Write or review code for 30 minutes',
      category: 'coding',
      difficulty: 'medium',
      xp: 90,
      target: 1,
    },
    {
      key: 'creative_draft',
      ar: 'ابتكار فكرة مشروع أو تصميم واجهة مصغرة',
      en: 'Sketch a new idea or mini UI layout',
      category: 'creativity',
      difficulty: 'medium',
      xp: 85,
      target: 1,
    },
    {
      key: 'learn_module',
      ar: 'قراءة فصل تعليمي أو تلخيص درس جديد',
      en: 'Read a chapter or summarize a lesson',
      category: 'learning',
      difficulty: 'easy',
      xp: 55,
      target: 1,
    },
    {
      key: 'deep_focus_3',
      ar: 'إتمام 3 جلسات تركيز متتالية (25 دقيقة)',
      en: 'Finish 3 focused work sprints (25 min)',
      category: 'focus',
      difficulty: 'hard',
      xp: 140,
      target: 3,
    },
    {
      key: 'algo_pair',
      ar: 'حل مسألتين خوارزميتين أو منطقيتين',
      en: 'Solve 2 algorithmic or logic puzzles',
      category: 'coding',
      difficulty: 'hard',
      xp: 130,
      target: 2,
    },
    {
      key: 'note_reflect',
      ar: 'تدوين 3 أفكار ملهمة في مفكرتك',
      en: 'Write down 3 inspiring insights',
      category: 'creativity',
      difficulty: 'easy',
      xp: 50,
      target: 3,
    },
    {
      key: 'video_study',
      ar: 'تطبيق درس عملي جديد خطوة بخطوة',
      en: 'Practice a new tutorial step by step',
      category: 'learning',
      difficulty: 'medium',
      xp: 80,
      target: 1,
    },
    {
      key: 'inbox_zero',
      ar: 'ترتيب قائمة مهامك وتحديد أهم 3 أولويات',
      en: 'Organize your backlog and pick top 3 priorities',
      category: 'focus',
      difficulty: 'easy',
      xp: 45,
      target: 1,
    },
  ];

  const DIFF_XP_MAP = { easy: 45, medium: 85, hard: 140 };

  /* --------------------------------------------------------------------------
     3. Badge Catalog (20 Badges: 5 Bronze, 5 Silver, 5 Gold, 5 Special)
     -------------------------------------------------------------------------- */
  const BADGES = [
    // --- BRONZE (5) ---
    {
      id: 'first_spark',
      tier: 'bronze',
      icon: 'spark',
      xpReward: 40,
      arName: 'بداية الرحلة',
      enName: 'First Spark',
      arDesc: 'سجّل أول إنجاز لك داخل عالم الإنجاز',
      enDesc: 'Log your very first achievement in Achievement World',
      condition: (s) => ({ current: s.stats.totalActions, target: 1 }),
    },
    {
      id: 'first_challenge',
      tier: 'bronze',
      icon: 'check',
      xpReward: 50,
      arName: 'أول تحدٍ',
      enName: 'First Victory',
      arDesc: 'أكمل أول تحدٍ يومي بنجاح',
      enDesc: 'Complete your first daily challenge',
      condition: (s) => ({ current: s.stats.challengesCompleted, target: 1 }),
    },
    {
      id: 'xp_250',
      tier: 'bronze',
      icon: 'bolt',
      xpReward: 45,
      arName: 'شرارة الطاقة',
      enName: 'Energy Spark',
      arDesc: 'اجمع 250 نقطة XP إجمالاً',
      enDesc: 'Accumulate 250 total XP',
      condition: (s) => ({ current: s.xp, target: 250 }),
    },
    {
      id: 'level_2',
      tier: 'bronze',
      icon: 'arrow',
      xpReward: 50,
      arName: 'الخطوة الثانية',
      enName: 'Level Two',
      arDesc: 'ارتقِ إلى المستوى 2',
      enDesc: 'Reach Level 2',
      condition: (s) => ({ current: getLevelInfo(s.xp).level, target: 2 }),
    },
    {
      id: 'focus_starter',
      tier: 'bronze',
      icon: 'clock',
      xpReward: 55,
      arName: 'تركيز هادئ',
      enName: 'Calm Focus',
      arDesc: 'أنجز نشاطين في مجال الإنتاجية',
      enDesc: 'Complete 2 focus & productivity activities',
      condition: (s) => ({ current: s.stats.categories.focus, target: 2 }),
    },

    // --- SILVER (5) ---
    {
      id: 'challenges_5',
      tier: 'silver',
      icon: 'target',
      xpReward: 90,
      arName: 'مثابرة يومية',
      enName: 'Steady Challenger',
      arDesc: 'أكمل 5 تحديات يومية',
      enDesc: 'Complete 5 daily challenges',
      condition: (s) => ({ current: s.stats.challengesCompleted, target: 5 }),
    },
    {
      id: 'xp_750',
      tier: 'silver',
      icon: 'gem',
      xpReward: 100,
      arName: 'جامع النقاط',
      enName: 'XP Collector',
      arDesc: 'اجمع 750 نقطة XP إجمالاً',
      enDesc: 'Reach 750 total XP',
      condition: (s) => ({ current: s.xp, target: 750 }),
    },
    {
      id: 'actions_8',
      tier: 'silver',
      icon: 'layers',
      xpReward: 90,
      arName: 'إيقاع متواصل',
      enName: 'Unstoppable Flow',
      arDesc: 'سجّل 8 إنجازات أو تحديات',
      enDesc: 'Log 8 total achievements or challenges',
      condition: (s) => ({ current: s.stats.totalActions, target: 8 }),
    },
    {
      id: 'level_4',
      tier: 'silver',
      icon: 'shield',
      xpReward: 110,
      arName: 'درع الإنجاز',
      enName: 'Shield of Grit',
      arDesc: 'ارتقِ إلى المستوى 4',
      enDesc: 'Reach Level 4',
      condition: (s) => ({ current: getLevelInfo(s.xp).level, target: 4 }),
    },
    {
      id: 'badge_hunter',
      tier: 'silver',
      icon: 'medal',
      xpReward: 120,
      arName: 'صائد الأوسمة',
      enName: 'Badge Hunter',
      arDesc: 'افتح 8 أوسمة في معرضك',
      enDesc: 'Unlock 8 badges in your gallery',
      condition: (s) => ({ current: Object.keys(s.unlockedBadges).length, target: 8 }),
    },

    // --- GOLD (5) ---
    {
      id: 'xp_1800',
      tier: 'gold',
      icon: 'sun',
      xpReward: 180,
      arName: 'سيد النقاط',
      enName: 'XP Sovereign',
      arDesc: 'اجمع 1,800 نقطة XP إجمالاً',
      enDesc: 'Reach 1,800 total XP',
      condition: (s) => ({ current: s.xp, target: 1800 }),
    },
    {
      id: 'challenges_12',
      tier: 'gold',
      icon: 'trophy',
      xpReward: 180,
      arName: 'بطل التحديات',
      enName: 'Challenge Champion',
      arDesc: 'أكمل 12 تحدياً يومياً',
      enDesc: 'Complete 12 daily challenges',
      condition: (s) => ({ current: s.stats.challengesCompleted, target: 12 }),
    },
    {
      id: 'level_6',
      tier: 'gold',
      icon: 'rocket',
      xpReward: 200,
      arName: 'صعود الأبطال',
      enName: 'Heroic Ascent',
      arDesc: 'ارتقِ إلى المستوى 6',
      enDesc: 'Reach Level 6',
      condition: (s) => ({ current: getLevelInfo(s.xp).level, target: 6 }),
    },
    {
      id: 'all_round_pro',
      tier: 'gold',
      icon: 'compass',
      xpReward: 190,
      arName: 'نجم التوازن',
      enName: 'Balanced Virtuoso',
      arDesc: 'أنجز 2 أنشطة في كل مجال من المجالات الأربعة',
      enDesc: 'Log at least 2 actions in all 4 categories',
      condition: (s) => {
        const cats = s.stats.categories;
        const done = ['coding', 'creativity', 'learning', 'focus'].filter((c) => cats[c] >= 2).length;
        return { current: done, target: 4 };
      },
    },
    {
      id: 'streak_7',
      tier: 'gold',
      icon: 'flame',
      xpReward: 210,
      arName: 'إرادة فولاذية',
      enName: 'Iron Will',
      arDesc: 'حافظ على سلسلة التزام 7 أيام متتالية',
      enDesc: 'Reach a 7-day activity streak',
      condition: (s) => ({ current: s.streak, target: 7 }),
    },

    // --- SPECIAL / LEGENDARY (5) ---
    {
      id: 'special_coder',
      tier: 'special',
      icon: 'code',
      xpReward: 150,
      arName: 'المبرمج',
      enName: 'The Coder',
      arDesc: 'أنجز 3 أنشطة أو تحديات في مجال البرمجة',
      enDesc: 'Complete 3 coding activities or challenges',
      condition: (s) => ({ current: s.stats.categories.coding, target: 3 }),
    },
    {
      id: 'special_creator',
      tier: 'special',
      icon: 'palette',
      xpReward: 150,
      arName: 'المبدع',
      enName: 'The Creator',
      arDesc: 'أنجز 3 أنشطة إبداعية أو أنشئ تحدياً مخصصاً',
      enDesc: 'Complete 3 creative activities or craft a custom challenge',
      condition: (s) => {
        const viaCustom = s.stats.customChallengesCreated >= 1 ? 3 : 0;
        return { current: Math.max(s.stats.categories.creativity, viaCustom), target: 3 };
      },
    },
    {
      id: 'special_genius',
      tier: 'special',
      icon: 'brain',
      xpReward: 180,
      arName: 'العبقري',
      enName: 'The Genius',
      arDesc: 'أنجز 3 أنشطة تعليمية أو ارتقِ إلى المستوى 5',
      enDesc: 'Complete 3 learning activities or reach Level 5',
      condition: (s) => {
        const viaLevel = getLevelInfo(s.xp).level >= 5 ? 3 : 0;
        return { current: Math.max(s.stats.categories.learning, viaLevel), target: 3 };
      },
    },
    {
      id: 'special_daily_master',
      tier: 'special',
      icon: 'star',
      xpReward: 220,
      arName: 'سيد اليوم',
      enName: 'Daily Grandmaster',
      arDesc: 'أكمل جميع تحديات اليوم في يوم واحد',
      enDesc: 'Complete every daily challenge in a single day',
      condition: (s) => {
        const total = s.dailyChallenges.length;
        const done = s.dailyChallenges.filter((c) => c.completed).length;
        if (s.stats.fullDaysCompleted >= 1) return { current: 1, target: 1 };
        return { current: done, target: Math.max(total, 1) };
      },
    },
    {
      id: 'special_legend',
      tier: 'special',
      icon: 'crown',
      xpReward: 350,
      arName: 'الأسطورة',
      enName: 'The Legend',
      arDesc: 'ارتقِ إلى المستوى 7 أو افتح 14 وساماً في المعرض',
      enDesc: 'Reach Level 7 or unlock 14 badges in your gallery',
      condition: (s) => {
        const level = getLevelInfo(s.xp).level;
        const unlocked = Object.keys(s.unlockedBadges).length;
        if (level >= 7) return { current: 14, target: 14 };
        return { current: unlocked, target: 14 };
      },
    },
  ];

  /* --------------------------------------------------------------------------
     4. Level Curve & Utility Helpers
     -------------------------------------------------------------------------- */
  function xpNeededForNextLevel(level) {
    return 250 + (level - 1) * 140;
  }

  function getLevelInfo(totalXp) {
    let level = 1;
    let remaining = Math.max(0, Math.floor(totalXp));
    while (remaining >= xpNeededForNextLevel(level)) {
      remaining -= xpNeededForNextLevel(level);
      level += 1;
    }
    const needed = xpNeededForNextLevel(level);
    const pct = Math.min(100, Math.round((remaining / needed) * 100));
    return { level, currentXp: remaining, neededXp: needed, pct, leftXp: needed - remaining };
  }

  function getRankTitle(level, lang) {
    let chosen = RANKS[0];
    for (const rank of RANKS) {
      if (level >= rank.minLevel) chosen = rank;
    }
    return chosen[lang];
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function createId(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function t(key) {
    return I18N[state.lang]?.[key] || I18N.ar[key] || key;
  }

  /* --------------------------------------------------------------------------
     5. Bespoke Metallic SVG Badge Renderer
     -------------------------------------------------------------------------- */
  function getBadgeGlyph(icon) {
    const glyphs = {
      spark: '<path d="M40 19l4.6 13.4L58 37l-13.4 4.6L40 55l-4.6-13.4L22 37l13.4-4.6L40 19z" fill="currentColor"/>',
      check: '<path d="M27 38l8.5 8.5L54 28" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      bolt: '<polygon points="43 17 25 40 39 40 36 58 55 34 41 34 43 17" fill="currentColor"/>',
      arrow: '<path d="M40 54V24M27 36l13-13 13 13" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      clock: '<circle cx="40" cy="38" r="14" stroke="currentColor" stroke-width="4" fill="none"/><path d="M40 30v9l6 4" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>',
      target: '<circle cx="40" cy="38" r="15" stroke="currentColor" stroke-width="3.6" fill="none"/><circle cx="40" cy="38" r="8" stroke="currentColor" stroke-width="3.2" fill="none"/><circle cx="40" cy="38" r="3" fill="currentColor"/>',
      gem: '<polygon points="40 20 56 32 50 53 30 53 24 32 40 20" stroke="currentColor" stroke-width="3.4" fill="rgba(255,255,255,0.22)"/><line x1="24" y1="32" x2="56" y2="32" stroke="currentColor" stroke-width="2.6"/>',
      layers: '<polygon points="40 20 57 29 40 38 23 29 40 20" fill="currentColor"/><path d="M23 38l17 9 17-9M23 47l17 9 17-9" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      shield: '<path d="M40 20l15 6v12c0 9-6.5 14.5-15 17-8.5-2.5-15-8-15-17V26l15-6z" fill="currentColor"/>',
      medal: '<circle cx="40" cy="34" r="10.5" fill="currentColor"/><path d="M34 43l-4 13 10-5 10 5-4-13" fill="currentColor" opacity="0.88"/>',
      sun: '<circle cx="40" cy="38" r="8.5" fill="currentColor"/><path d="M40 19v5M40 52v5M21 38h5M54 38h5M26.5 24.5l3.5 3.5M50 48l3.5 3.5M53.5 24.5L50 28M30 48l-3.5 3.5" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>',
      trophy: '<path d="M28 23h24v10c0 7-5 12-12 12s-12-5-12-12V23z" fill="currentColor"/><path d="M28 26h-6c0 6 2.5 9 6 10M52 26h6c0 6-2.5 9-6 10" stroke="currentColor" stroke-width="3.2" fill="none"/><path d="M40 45v7M32 54h16" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/>',
      rocket: '<path d="M40 18c6 6 9 14 9 23l-4 6H35l-4-6c0-9 3-17 9-23z" fill="currentColor"/><circle cx="40" cy="33" r="3.4" fill="#09111f"/><path d="M35 47l5 9 5-9" fill="#f59e0b"/>',
      compass: '<circle cx="40" cy="38" r="15" stroke="currentColor" stroke-width="3.6" fill="none"/><polygon points="48 30 43.2 41.2 32 46 36.8 34.8 48 30" fill="currentColor"/>',
      flame: '<path d="M41.5 18c1 6-2 11-5 14.5-2.5 3-4.5 5.4-4.5 9 0 4 3 7.5 8 7.5 5 0 8.5-3.8 8.5-8.6 0-2.5-.9-4.7-2-6.7 4 2.5 8.5 7.7 8.5 13.8 0 6.8-6.4 10.5-15 10.5-8.5 0-15-4.8-15-13.2 0-9.2 6.8-14.2 11.4-19 2.6-2.8 4.4-5 5.1-7.8z" fill="currentColor"/>',
      code: '<path d="M31 28L20 38l11 10M49 28l11 10-11 10M43.5 23l-7 30" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      palette: '<path d="M40 20c-10.5 0-19 7.8-19 17.5S29.5 55 40 55c2.2 0 4-1.8 4-4 0-1.1-.4-2-1.1-2.8-.7-.8-1-1.7-1-2.7 0-2.2 1.8-4 4-4h4.6c5.3 0 8.5-3.7 8.5-8.2C59 25.8 50.5 20 40 20z" fill="currentColor"/><circle cx="31" cy="34" r="2.7" fill="#09111f"/><circle cx="38" cy="28" r="2.7" fill="#09111f"/><circle cx="48" cy="31" r="2.7" fill="#09111f"/>',
      brain: '<path d="M39 24c-6 0-10 4-10 9.5 0 1 .2 2 .5 2.8-2.6 1.5-4.5 4.2-4.5 7.4 0 4.6 3.7 8.3 8.3 8.3H39V24zM41 24c6 0 10 4 10 9.5 0 1-.2 2-.5 2.8 2.6 1.5 4.5 4.2 4.5 7.4 0 4.6-3.7 8.3-8.3 8.3H41V24z" fill="currentColor"/><circle cx="34" cy="39" r="2" fill="#09111f"/><circle cx="46" cy="39" r="2" fill="#09111f"/>',
      star: '<path d="M40 18l6.2 12.8 14 2-10.2 9.8 2.5 13.8L40 49.8 27.5 56.4 30 42.6 19.8 32.8l14-2L40 18z" fill="currentColor"/>',
      crown: '<path d="M21 50h38l-3-21-9.5 8.5L40 22l-6.5 15.5L24 29l-3 21z" fill="currentColor"/><rect x="23" y="52" width="34" height="5" rx="2.5" fill="currentColor"/>',
    };
    return glyphs[icon] || glyphs.star;
  }

  function renderBadgeSVG(badge, uniqueSeed = '') {
    const idPrefix = `bg_${badge.id}_${uniqueSeed}`.replace(/[^a-zA-Z0-9_]/g, '');
    const palettes = {
      bronze: { outer1: '#f59e0b', outer2: '#92400e', inner: '#1f1409', glyph: '#fcd34d', ring: 'rgba(245,158,11,0.45)' },
      silver: { outer1: '#f1f5f9', outer2: '#64748b', inner: '#111827', glyph: '#e2e8f0', ring: 'rgba(203,213,225,0.45)' },
      gold: { outer1: '#fef08a', outer2: '#b45309', inner: '#1c1608', glyph: '#fde047', ring: 'rgba(251,191,36,0.58)' },
      special: { outer1: '#22d3ee', outer2: '#10b981', inner: '#091b22', glyph: '#fde047', ring: 'rgba(45,212,191,0.65)' },
    };
    const p = palettes[badge.tier] || palettes.bronze;

    return `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${idPrefix}_g" x1="10" y1="6" x2="70" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${p.outer1}"/>
            <stop offset="100%" stop-color="${p.outer2}"/>
          </linearGradient>
        </defs>
        ${badge.tier === 'special' || badge.tier === 'gold' ? `<circle cx="40" cy="40" r="37" stroke="${p.ring}" stroke-width="1.5" stroke-dasharray="4 4"/>` : ''}
        <path d="M40 6L68 18V41C68 57.5 55.8 68.8 40 74C24.2 68.8 12 57.5 12 41V18L40 6Z" fill="url(#${idPrefix}_g)"/>
        <path d="M40 11L63 21V40.2C63 53.8 52.8 63.3 40 67.8C27.2 63.3 17 53.8 17 40.2V21L40 11Z" fill="${p.inner}"/>
        <path d="M40 14L60 22.8V39.8C60 51.6 51.1 59.9 40 64C28.9 59.9 20 51.6 20 39.8V22.8L40 14Z" stroke="${p.outer1}" stroke-opacity="0.35" stroke-width="1.2"/>
        <g style="color: ${p.glyph}; transform-origin: 40px 38px;">
          ${getBadgeGlyph(badge.icon)}
        </g>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     6. Daily Challenge Generator & Default State
     -------------------------------------------------------------------------- */
  function generateDailyChallenges(dateKey, offset = 0) {
    const daySeed = dateKey.split('-').reduce((acc, part) => acc + Number(part), 0) + offset;
    const picked = [];
    for (let i = 0; i < 5; i++) {
      const tpl = DAILY_CHALLENGE_POOL[(daySeed + i * 2) % DAILY_CHALLENGE_POOL.length];
      if (!picked.some((p) => p.key === tpl.key)) {
        picked.push(tpl);
      } else {
        const alt = DAILY_CHALLENGE_POOL[(daySeed + i + 1) % DAILY_CHALLENGE_POOL.length];
        picked.push(alt);
      }
    }
    return picked.map((tpl) => ({
      id: createId('ch'),
      key: tpl.key,
      ar: tpl.ar,
      en: tpl.en,
      category: tpl.category,
      difficulty: tpl.difficulty,
      xp: tpl.xp,
      progress: 0,
      target: tpl.target,
      completed: false,
      custom: false,
    }));
  }

  function createDefaultState() {
    const today = getTodayKey();
    const now = new Date().toISOString();
    return {
      version: 1,
      lang: 'ar',
      sound: true,
      profile: {
        name: 'المستكشف',
        avatar: 'star',
      },
      xp: 120,
      streak: 1,
      lastActiveDate: today,
      lastChallengeDate: today,
      dayShuffleOffset: 0,
      stats: {
        totalActions: 1,
        challengesCompleted: 0,
        customChallengesCreated: 0,
        fullDaysCompleted: 0,
        categories: {
          coding: 1,
          creativity: 0,
          learning: 0,
          focus: 0,
        },
      },
      dailyChallenges: generateDailyChallenges(today, 0),
      unlockedBadges: {
        first_spark: now,
      },
      activities: [
        {
          id: createId('act'),
          type: 'badge',
          ar: 'تم فتح وسام: بداية الرحلة',
          en: 'Badge unlocked: First Spark',
          xp: 40,
          timestamp: now,
        },
        {
          id: createId('act'),
          type: 'xp',
          ar: 'إعداد بيئة عملك وبدء رحلة الإنجاز',
          en: 'Set up your workspace and began your journey',
          xp: 80,
          timestamp: now,
        },
      ],
    };
  }

  /* --------------------------------------------------------------------------
     7. State Persistence & Streak Check
     -------------------------------------------------------------------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const merged = {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        stats: {
          ...base.stats,
          ...(parsed.stats || {}),
          categories: {
            ...base.stats.categories,
            ...(parsed.stats?.categories || {}),
          },
        },
      };
      if (!Array.isArray(merged.dailyChallenges) || merged.dailyChallenges.length === 0) {
        merged.dailyChallenges = generateDailyChallenges(getTodayKey(), 0);
      }
      if (!Array.isArray(merged.activities)) merged.activities = [];
      if (!merged.unlockedBadges || typeof merged.unlockedBadges !== 'object') merged.unlockedBadges = {};
      return merged;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or restricted mode; ignore gracefully
    }
  }

  function ensureDailyReset() {
    const today = getTodayKey();
    if (state.lastChallengeDate !== today) {
      const last = new Date(state.lastActiveDate || today);
      const now = new Date(today);
      const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        // Keep streak alive when returning the next day
      } else if (diffDays > 1) {
        state.streak = 1;
      }
      const customKeep = state.dailyChallenges
        .filter((c) => c.custom)
        .map((c) => ({ ...c, progress: 0, completed: false }));
      state.dailyChallenges = [...generateDailyChallenges(today, 0), ...customKeep];
      state.lastChallengeDate = today;
      saveState();
    }
  }

  function touchStreak() {
    const today = getTodayKey();
    if (state.lastActiveDate === today) return;
    const prev = new Date(state.lastActiveDate || today);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) state.streak += 1;
    else if (diffDays > 1) state.streak = 1;
    state.lastActiveDate = today;
  }

  /* --------------------------------------------------------------------------
     8. Audio Feedback (Web Audio API) & Confetti Canvas
     -------------------------------------------------------------------------- */
  let audioCtx = null;
  function playTone(type = 'xp') {
    if (!state.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes =
        type === 'badge'
          ? [523.25, 659.25, 783.99, 1046.5]
          : type === 'level'
          ? [440, 554.37, 659.25, 880]
          : [587.33, 880];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === 'badge' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.085 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.3);
      });
    } catch {
      // Audio blocked by browser policy
    }
  }

  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiParticles = [];
  let confettiRaf = null;

  function launchConfetti(count = 75) {
    const w = (confettiCanvas.width = window.innerWidth);
    const h = (confettiCanvas.height = window.innerHeight);
    const colors = ['#22d3ee', '#10b981', '#fbbf24', '#f59e0b', '#e2e8f0', '#34d399'];

    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: w * 0.5 + (Math.random() - 0.5) * 240,
        y: h * 0.32 + (Math.random() - 0.5) * 80,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 10 - 3,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        life: 1,
        decay: 0.009 + Math.random() * 0.008,
      });
    }

    if (!confettiRaf) animateConfetti();
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles = confettiParticles.filter((p) => p.life > 0);
    for (const p of confettiParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vRot;
      p.life -= p.decay;
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rot * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }
    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(animateConfetti);
    } else {
      confettiRaf = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* --------------------------------------------------------------------------
     9. Core App State & Filter Variables
     -------------------------------------------------------------------------- */
  let state = loadState();
  let currentView = 'overview';
  let challengeCategoryFilter = 'all';
  let badgeTierFilter = 'all';
  let badgeStatusFilter = 'all';
  let badgeSearchQuery = '';
  let activityTypeFilter = 'all';
  const celebrationQueue = [];
  let celebrationOpen = false;

  ensureDailyReset();

  /* --------------------------------------------------------------------------
     10. Mutation Engine: XP, Logging, Auto-Unlocking Badges
     -------------------------------------------------------------------------- */
  function addActivity(type, ar, en, xp = 0) {
    state.activities.unshift({
      id: createId('act'),
      type,
      ar,
      en,
      xp,
      timestamp: new Date().toISOString(),
    });
    if (state.activities.length > 80) {
      state.activities = state.activities.slice(0, 80);
    }
  }

  function showToast(message, variant = 'info') {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = `toast toast-${variant}`;
    el.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'opacity 240ms ease, transform 240ms ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function queueCelebration(item) {
    celebrationQueue.push(item);
    if (!celebrationOpen) showNextCelebration();
  }

  function showNextCelebration() {
    const modal = document.getElementById('celebration-modal');
    if (celebrationQueue.length === 0) {
      celebrationOpen = false;
      modal.classList.add('hidden');
      return;
    }
    celebrationOpen = true;
    const item = celebrationQueue.shift();
    document.getElementById('celebration-kicker').textContent = item.kicker;
    document.getElementById('celebration-emblem').innerHTML = item.emblem;
    document.getElementById('celebration-title').textContent = item.title;
    document.getElementById('celebration-desc').textContent = item.desc;
    document.getElementById('celebration-reward').textContent = item.reward;
    modal.classList.remove('hidden');
    launchConfetti(90);
    playTone(item.kind === 'level' ? 'level' : 'badge');
  }

  function grantXp(amount, arText, enText, category = null, actType = 'xp') {
    touchStreak();
    const beforeLevel = getLevelInfo(state.xp).level;
    state.xp += amount;
    if (category && state.stats.categories[category] !== undefined) {
      state.stats.categories[category] += 1;
      state.stats.totalActions += 1;
    }
    addActivity(actType, arText, enText, amount);

    const afterLevel = getLevelInfo(state.xp).level;
    if (afterLevel > beforeLevel) {
      const rank = getRankTitle(afterLevel, state.lang);
      addActivity(
        'level',
        `ارتقيت إلى المستوى ${afterLevel} (${getRankTitle(afterLevel, 'ar')})`,
        `Reached Level ${afterLevel} (${getRankTitle(afterLevel, 'en')})`,
        0
      );
      queueCelebration({
        kind: 'level',
        kicker: t('celebration.level'),
        emblem: `
          <svg viewBox="0 0 80 80" fill="none">
            <defs>
              <linearGradient id="lvlCeleb" x1="10" y1="10" x2="70" y2="70">
                <stop offset="0%" stop-color="#22d3ee"/>
                <stop offset="55%" stop-color="#10b981"/>
                <stop offset="100%" stop-color="#fbbf24"/>
              </linearGradient>
            </defs>
            <circle cx="40" cy="40" r="34" fill="rgba(34,211,238,0.14)" stroke="url(#lvlCeleb)" stroke-width="4"/>
            <text x="40" y="50" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="30" font-weight="800">${afterLevel}</text>
          </svg>
        `,
        title: state.lang === 'ar' ? `المستوى ${afterLevel}` : `Level ${afterLevel}`,
        desc: rank,
        reward: state.lang === 'ar' ? `إجمالي نقاطك: ${state.xp} XP` : `Total XP: ${state.xp} XP`,
      });
    } else {
      playTone('xp');
    }

    evaluateAchievements();
    saveState();
    renderAll();
  }

  function evaluateAchievements() {
    let unlockedAny = true;
    let safetyPasses = 0;

    while (unlockedAny && safetyPasses < 6) {
      unlockedAny = false;
      safetyPasses += 1;

      for (const badge of BADGES) {
        if (state.unlockedBadges[badge.id]) continue;
        const { current, target } = badge.condition(state);
        if (current >= target) {
          state.unlockedBadges[badge.id] = new Date().toISOString();
          const beforeLevel = getLevelInfo(state.xp).level;
          state.xp += badge.xpReward;
          unlockedAny = true;

          addActivity(
            'badge',
            `تم فتح وسام: ${badge.arName}`,
            `Badge unlocked: ${badge.enName}`,
            badge.xpReward
          );

          showToast(
            state.lang === 'ar'
              ? `🏆 وسام جديد: ${badge.arName} (+${badge.xpReward} XP)`
              : `🏆 Badge unlocked: ${badge.enName} (+${badge.xpReward} XP)`,
            'gold'
          );

          queueCelebration({
            kind: 'badge',
            kicker: t('celebration.badge'),
            emblem: renderBadgeSVG(badge, 'celeb'),
            title: state.lang === 'ar' ? badge.arName : badge.enName,
            desc: state.lang === 'ar' ? badge.arDesc : badge.enDesc,
            reward: `+${badge.xpReward} XP`,
          });

          const afterLevel = getLevelInfo(state.xp).level;
          if (afterLevel > beforeLevel) {
            addActivity(
              'level',
              `ارتقيت إلى المستوى ${afterLevel} (${getRankTitle(afterLevel, 'ar')})`,
              `Reached Level ${afterLevel} (${getRankTitle(afterLevel, 'en')})`,
              0
            );
          }
        }
      }
    }
  }

  function advanceChallenge(challengeId, completeAll = false) {
    const ch = state.dailyChallenges.find((c) => c.id === challengeId);
    if (!ch || ch.completed) return;

    ch.progress = completeAll ? ch.target : Math.min(ch.target, ch.progress + 1);
    if (ch.progress >= ch.target) {
      ch.completed = true;
      state.stats.challengesCompleted += 1;

      const allDone = state.dailyChallenges.every((c) => c.completed);
      if (allDone && state.dailyChallenges.length > 0) {
        state.stats.fullDaysCompleted += 1;
      }

      const arTitle = ch.custom ? `إتمام تحدي: ${ch.ar}` : `إتمام تحدي: ${ch.ar}`;
      const enTitle = ch.custom ? `Completed: ${ch.en}` : `Completed: ${ch.en}`;
      showToast(
        state.lang === 'ar' ? `✅ تم إتمام التحدي (+${ch.xp} XP)` : `✅ Challenge completed (+${ch.xp} XP)`,
        'success'
      );
      grantXp(ch.xp, arTitle, enTitle, ch.category, 'challenge');
    } else {
      playTone('xp');
      showToast(
        state.lang === 'ar'
          ? `تقدم رائع: ${ch.progress} / ${ch.target}`
          : `Progress updated: ${ch.progress} / ${ch.target}`,
        'info'
      );
      saveState();
      renderAll();
    }
  }

  function deleteChallenge(challengeId) {
    state.dailyChallenges = state.dailyChallenges.filter((c) => c.id !== challengeId);
    saveState();
    renderAll();
  }

  /* --------------------------------------------------------------------------
     11. Rendering Functions
     -------------------------------------------------------------------------- */
  function applyLanguage() {
    const lang = state.lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key]) el.placeholder = I18N[lang][key];
    });

    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    // Update category selects
    document.querySelectorAll('#log-category-select, #challenge-category-select').forEach((sel) => {
      const val = sel.value;
      sel.innerHTML = ['coding', 'creativity', 'learning', 'focus']
        .map((c) => `<option value="${c}">${t(`cat.${c}`)}</option>`)
        .join('');
      sel.value = val || 'coding';
    });

    const diffSel = document.getElementById('challenge-difficulty-select');
    if (diffSel) {
      const dVal = diffSel.value;
      diffSel.innerHTML = ['easy', 'medium', 'hard']
        .map((d) => `<option value="${d}">${t(`diff.${d}`)} (+${DIFF_XP_MAP[d]} XP)</option>`)
        .join('');
      diffSel.value = dVal || 'medium';
    }

    updateViewHeader();
  }

  function updateViewHeader() {
    const map = {
      overview: ['overview.heading', 'overview.subheading'],
      challenges: ['challenges.heading', 'challenges.subheading'],
      badges: ['badges.heading', 'badges.subheading'],
      activity: ['activity.heading', 'activity.subheading'],
      settings: ['settings.heading', 'settings.subheading'],
    };
    const [hKey, sKey] = map[currentView] || map.overview;
    document.getElementById('page-title').textContent = t(hKey);
    document.getElementById('page-subtitle').textContent = t(sKey);
  }

  function renderAvatarMarkup(avatarId) {
    const av = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
    return `<svg viewBox="0 0 24 24" style="color:${av.color}">${av.svg}</svg>`;
  }

  function getDisplayName() {
    const raw = (state.profile.name || '').trim();
    if (!raw || raw === 'المستكشف' || raw === 'Explorer') {
      return state.lang === 'ar' ? 'المستكشف' : 'Explorer';
    }
    return raw;
  }

  function renderPlayerAndStats() {
    const lang = state.lang;
    const displayName = getDisplayName();
    const lvl = getLevelInfo(state.xp);
    const rank = getRankTitle(lvl.level, lang);
    const unlockedCount = Object.keys(state.unlockedBadges).length;
    const completedToday = state.dailyChallenges.filter((c) => c.completed).length;
    const totalToday = state.dailyChallenges.length;

    // Sidebar player card
    document.getElementById('sidebar-avatar').innerHTML = renderAvatarMarkup(state.profile.avatar);
    document.getElementById('sidebar-level-chip').textContent = lvl.level;
    document.getElementById('sidebar-player-name').textContent = displayName;
    document.getElementById('sidebar-player-rank').textContent = rank;
    document.getElementById('sidebar-streak-value').textContent = state.streak;

    document.getElementById('nav-challenges-count').textContent = `${completedToday}/${totalToday}`;
    document.getElementById('nav-badges-count').textContent = `${unlockedCount}/${BADGES.length}`;

    // Topbar
    document.getElementById('topbar-xp-value').textContent = state.xp.toLocaleString();
    document.getElementById('sound-on-icon').classList.toggle('hidden', !state.sound);
    document.getElementById('sound-off-icon').classList.toggle('hidden', state.sound);

    // Hero
    document.getElementById('hero-rank-badge').textContent = rank;
    document.getElementById('hero-date-label').textContent = new Date().toLocaleDateString(
      lang === 'ar' ? 'ar-EG' : 'en-US',
      { weekday: 'long', day: 'numeric', month: 'long' }
    );
    document.getElementById('hero-greeting').textContent =
      lang === 'ar' ? `مرحباً، ${displayName}` : `Welcome back, ${displayName}`;

    document.getElementById('hero-summary').textContent =
      lang === 'ar'
        ? completedToday === totalToday && totalToday > 0
          ? 'أحسنت! لقد أكملت جميع تحديات اليوم. واصل جمع النقاط أو أضف تحدياً مخصصاً جديداً.'
          : `متبقي لك ${totalToday - completedToday} تحديات يومية اليوم. كل خطوة تمنحك نقاط XP وتقربك من الأوسمة الأسطورية.`
        : completedToday === totalToday && totalToday > 0
        ? 'Incredible! You cleared every daily challenge today. Keep building XP or add a custom challenge.'
        : `You have ${totalToday - completedToday} daily challenges left today. Every step earns XP and unlocks rare badges.`;

    document.getElementById('xp-progress-text').textContent =
      lang === 'ar'
        ? `المستوى ${lvl.level} · ${lvl.currentXp} / ${lvl.neededXp} XP`
        : `Level ${lvl.level} · ${lvl.currentXp} / ${lvl.neededXp} XP`;
    document.getElementById('xp-remaining-text').textContent =
      lang === 'ar' ? `متبقي ${lvl.leftXp} XP` : `${lvl.leftXp} XP to next`;

    const bar = document.getElementById('hero-xp-fill');
    bar.style.width = `${lvl.pct}%`;
    document.getElementById('hero-xp-progressbar').setAttribute('aria-valuenow', String(lvl.pct));

    const radial = document.getElementById('hero-radial-progress');
    radial.setAttribute('stroke-dasharray', RADIAL_CIRCUMFERENCE.toFixed(2));
    radial.setAttribute('stroke-dashoffset', (RADIAL_CIRCUMFERENCE * (1 - lvl.pct / 100)).toFixed(2));
    document.getElementById('hero-level-value').textContent = lvl.level;
    document.getElementById('hero-level-pct').textContent = `${lvl.pct}%`;

    // KPI Cards
    document.getElementById('stat-total-xp').textContent = state.xp.toLocaleString();
    document.getElementById('stat-badges-unlocked').textContent = `${unlockedCount} / ${BADGES.length}`;
    document.getElementById('stat-today-challenges').textContent = `${completedToday} / ${totalToday}`;
    document.getElementById('stat-streak').textContent =
      lang === 'ar' ? `${state.streak} يوم` : `${state.streak}d`;
  }

  function renderQuickActions() {
    const grid = document.getElementById('quick-actions-grid');
    grid.innerHTML = QUICK_ACTIONS.map((qa) => {
      const title = state.lang === 'ar' ? qa.arTitle : qa.enTitle;
      const sub = state.lang === 'ar' ? qa.arSub : qa.enSub;
      return `
        <button type="button" class="quick-action-btn" data-quick-action="${qa.id}">
          <div class="quick-action-top">
            <span class="quick-action-icon" style="background:${qa.bg}; color:${qa.color}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                ${qa.icon}
              </svg>
            </span>
            <span class="qa-xp">+${qa.xp} XP</span>
          </div>
          <span class="qa-title">${escapeHtml(title)}</span>
          <span class="qa-sub">${escapeHtml(sub)}</span>
        </button>
      `;
    }).join('');
  }

  function renderChallengeCard(ch) {
    const title = state.lang === 'ar' ? ch.ar : ch.en;
    const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
    const isMulti = ch.target > 1;
    return `
      <article class="challenge-card ${ch.completed ? 'completed' : ''}">
        <button
          type="button"
          class="challenge-check"
          data-complete-challenge="${ch.id}"
          aria-label="${escapeHtml(title)}"
          ${ch.completed ? 'disabled' : ''}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </button>

        <div class="challenge-body">
          <div class="challenge-title-row">
            <span class="challenge-title">${escapeHtml(title)}</span>
            <span class="cat-tag cat-${ch.category}">${t(`cat.${ch.category}`)}</span>
            <span class="diff-tag diff-${ch.difficulty}">${t(`diff.${ch.difficulty}`)}</span>
          </div>
          ${
            isMulti
              ? `<div class="challenge-progress-row">
                   <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                   <span class="challenge-step-text">${ch.progress} / ${ch.target}</span>
                 </div>`
              : ''
          }
        </div>

        <div class="challenge-side">
          ${
            isMulti && !ch.completed
              ? `<button type="button" class="step-btn" data-step-challenge="${ch.id}">+1</button>`
              : ''
          }
          <span class="xp-chip">+${ch.xp} XP</span>
          ${
            ch.custom
              ? `<button type="button" class="delete-btn" data-delete-challenge="${ch.id}" aria-label="Delete">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                     <polyline points="3 6 5 6 21 6"/>
                     <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                   </svg>
                 </button>`
              : ''
          }
        </div>
      </article>
    `;
  }

  function renderChallenges() {
    const overviewList = document.getElementById('overview-challenges-list');
    overviewList.innerHTML = state.dailyChallenges.slice(0, 4).map(renderChallengeCard).join('');

    const completed = state.dailyChallenges.filter((c) => c.completed).length;
    const total = state.dailyChallenges.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    document.getElementById('challenges-completion-text').textContent = `${completed} / ${total}`;
    document.getElementById('daily-completion-bar').style.width = `${pct}%`;

    const filters = document.getElementById('challenge-category-filters');
    filters.innerHTML = ['all', 'coding', 'creativity', 'learning', 'focus']
      .map(
        (cat) =>
          `<button type="button" class="chip ${challengeCategoryFilter === cat ? 'active' : ''}" data-challenge-cat="${cat}">${t(`cat.${cat}`)}</button>`
      )
      .join('');

    const filtered = state.dailyChallenges.filter(
      (ch) => challengeCategoryFilter === 'all' || ch.category === challengeCategoryFilter
    );
    const fullList = document.getElementById('challenges-full-list');
    fullList.innerHTML =
      filtered.length > 0
        ? filtered.map(renderChallengeCard).join('')
        : `<div class="empty-state">${state.lang === 'ar' ? 'لا توجد تحديات في هذا المجال اليوم.' : 'No challenges in this category today.'}</div>`;
  }

  function renderMastery() {
    const grid = document.getElementById('mastery-grid');
    const cats = [
      { id: 'coding', target: 10, color: '#22d3ee' },
      { id: 'creativity', target: 10, color: '#fbbf24' },
      { id: 'learning', target: 10, color: '#34d399' },
      { id: 'focus', target: 10, color: '#cbd5e1' },
    ];
    grid.innerHTML = cats
      .map((c) => {
        const val = state.stats.categories[c.id] || 0;
        const pct = Math.min(100, Math.round((val / c.target) * 100));
        return `
          <div class="mastery-item">
            <div class="mastery-head">
              <span class="mastery-name" style="color:${c.color}">${t(`cat.${c.id}`)}</span>
              <span class="mastery-count">${val}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%; background:${c.color}"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderBadgeCard(badge, seed = 'grid') {
    const unlockedAt = state.unlockedBadges[badge.id];
    const isUnlocked = Boolean(unlockedAt);
    const { current, target } = badge.condition(state);
    const pct = isUnlocked ? 100 : Math.min(100, Math.round((current / target) * 100));
    const name = state.lang === 'ar' ? badge.arName : badge.enName;
    const desc = state.lang === 'ar' ? badge.arDesc : badge.enDesc;

    return `
      <button
        type="button"
        class="badge-card tier-${badge.tier} ${isUnlocked ? 'unlocked' : 'locked'}"
        data-open-badge="${badge.id}"
      >
        <span class="badge-tier-pill">${t(`tier.${badge.tier}`)}</span>
        <div class="badge-emblem">${renderBadgeSVG(badge, seed)}</div>
        <h3 class="badge-name">${escapeHtml(name)}</h3>
        <p class="badge-desc">${escapeHtml(desc)}</p>
        <div class="badge-foot">
          ${
            isUnlocked
              ? `<span class="badge-earned-tag">✓ ${t('badge.unlocked')} · +${badge.xpReward} XP</span>`
              : `<div class="badge-foot-meta">
                   <span class="mono-num">${Math.min(current, target)} / ${target}</span>
                   <span class="mono-num">+${badge.xpReward} XP</span>
                 </div>
                 <div class="progress-track">
                   <div class="progress-fill" style="width:${pct}%"></div>
                 </div>`
          }
        </div>
      </button>
    `;
  }

  function renderBadges() {
    // Overview special spotlight
    const specialBadges = BADGES.filter((b) => b.tier === 'special');
    document.getElementById('overview-special-badges').innerHTML = specialBadges
      .map((b) => renderBadgeCard(b, 'spot'))
      .join('');

    // Tier summary cards
    const summaryGrid = document.getElementById('tier-summary-grid');
    summaryGrid.innerHTML = ['bronze', 'silver', 'gold', 'special']
      .map((tier) => {
        const list = BADGES.filter((b) => b.tier === tier);
        const done = list.filter((b) => Boolean(state.unlockedBadges[b.id])).length;
        const pct = Math.round((done / list.length) * 100);
        return `
          <div class="tier-summary-card tier-${tier}">
            <div class="tier-summary-top">
              <span class="tier-summary-name">${t(`tierPlural.${tier}`)}</span>
              <span class="tier-dot"></span>
            </div>
            <strong class="tier-summary-count">${done} / ${list.length}</strong>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join('');

    // Tier filter chips
    document.getElementById('badge-tier-filters').innerHTML = ['all', 'bronze', 'silver', 'gold', 'special']
      .map(
        (tier) =>
          `<button type="button" class="chip ${badgeTierFilter === tier ? 'active' : ''}" data-badge-tier="${tier}">${t(`tier.${tier}`)}</button>`
      )
      .join('');

    // Segmented status buttons
    document.querySelectorAll('#badge-status-filters .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.status === badgeStatusFilter);
    });

    // Filtered grid
    const q = badgeSearchQuery.trim().toLowerCase();
    const filtered = BADGES.filter((b) => {
      if (badgeTierFilter !== 'all' && b.tier !== badgeTierFilter) return false;
      const isUnlocked = Boolean(state.unlockedBadges[b.id]);
      if (badgeStatusFilter === 'unlocked' && !isUnlocked) return false;
      if (badgeStatusFilter === 'locked' && isUnlocked) return false;
      if (q) {
        const hay = `${b.arName} ${b.enName} ${b.arDesc} ${b.enDesc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const fullGrid = document.getElementById('badges-full-grid');
    fullGrid.innerHTML = filtered.map((b) => renderBadgeCard(b, 'full')).join('');
    document.getElementById('badges-empty-state').classList.toggle('hidden', filtered.length > 0);
  }

  function formatRelativeTime(iso) {
    const date = new Date(iso);
    const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
    if (diffSec < 60) return state.lang === 'ar' ? 'الآن' : 'Just now';
    if (diffSec < 3600) {
      const m = Math.floor(diffSec / 60);
      return state.lang === 'ar' ? `منذ ${m} د` : `${m}m ago`;
    }
    if (diffSec < 86400) {
      const h = Math.floor(diffSec / 3600);
      return state.lang === 'ar' ? `منذ ${h} س` : `${h}h ago`;
    }
    return date.toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric' });
  }

  function renderActivityItem(act) {
    const iconSvg =
      act.type === 'badge'
        ? '<circle cx="12" cy="8" r="5"/><path d="M15 12l1.5 9-4.5-2.5L7.5 21 9 12"/>'
        : act.type === 'challenge'
        ? '<polyline points="20 6 9 17 4 12"/>'
        : act.type === 'level'
        ? '<path d="M12 19V5M5 12l7-7 7 7"/>'
        : '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>';

    const text = state.lang === 'ar' ? act.ar : act.en;
    return `
      <div class="activity-item">
        <span class="activity-icon act-${act.type}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${iconSvg}
          </svg>
        </span>
        <div class="activity-body">
          <span class="activity-title">${escapeHtml(text)}</span>
          <span class="activity-time">${formatRelativeTime(act.timestamp)}</span>
        </div>
        ${act.xp > 0 ? `<span class="activity-xp">+${act.xp} XP</span>` : ''}
      </div>
    `;
  }

  function renderActivities() {
    document.getElementById('overview-activity-list').innerHTML = state.activities
      .slice(0, 5)
      .map(renderActivityItem)
      .join('');

    document.getElementById('activity-type-filters').innerHTML = ['all', 'xp', 'challenge', 'badge', 'level']
      .map(
        (type) =>
          `<button type="button" class="chip ${activityTypeFilter === type ? 'active' : ''}" data-act-type="${type}">${t(`actType.${type}`)}</button>`
      )
      .join('');

    const filtered = state.activities.filter(
      (a) => activityTypeFilter === 'all' || a.type === activityTypeFilter
    );
    document.getElementById('activity-full-list').innerHTML =
      filtered.length > 0
        ? filtered.map(renderActivityItem).join('')
        : `<div class="empty-state">${state.lang === 'ar' ? 'لا توجد نشاطات مطابقة.' : 'No matching activities yet.'}</div>`;
  }

  function renderSettings() {
    document.getElementById('profile-name-input').value = getDisplayName();
    document.getElementById('settings-sound-switch').setAttribute('aria-checked', String(state.sound));

    document.getElementById('avatar-picker').innerHTML = AVATARS.map(
      (av) => `
        <button
          type="button"
          class="avatar-choice ${state.profile.avatar === av.id ? 'active' : ''}"
          data-pick-avatar="${av.id}"
          aria-label="${av.id}"
        >
          <svg viewBox="0 0 24 24" style="color:${av.color}">${av.svg}</svg>
        </button>
      `
    ).join('');
  }

  function updateResetCountdown() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const diff = Math.max(0, midnight - now);
    const hrs = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    const label =
      state.lang === 'ar'
        ? `تتجدد التحديات بعد ${hrs}:${mins}:${secs}`
        : `Daily reset in ${hrs}:${mins}:${secs}`;
    document.getElementById('overview-reset-countdown').textContent = label;
    document.getElementById('challenges-reset-timer').textContent = label;
  }

  function renderAll() {
    applyLanguage();
    renderPlayerAndStats();
    renderQuickActions();
    renderChallenges();
    renderMastery();
    renderBadges();
    renderActivities();
    renderSettings();
    updateResetCountdown();
  }

  /* --------------------------------------------------------------------------
     12. Navigation & Modal Helpers
     -------------------------------------------------------------------------- */
  function switchView(view) {
    currentView = view;
    document.querySelectorAll('.view').forEach((el) => el.classList.toggle('active', el.id === `view-${view}`));
    document.querySelectorAll('[data-view]').forEach((el) => {
      if (el.classList.contains('nav-item') || el.classList.contains('bottom-nav-btn')) {
        el.classList.toggle('active', el.dataset.view === view);
      }
    });
    updateViewHeader();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.add('visible');
  }

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('visible');
  }

  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function openBadgeDetail(badgeId) {
    const badge = BADGES.find((b) => b.id === badgeId);
    if (!badge) return;
    const unlockedAt = state.unlockedBadges[badge.id];
    const isUnlocked = Boolean(unlockedAt);
    const { current, target } = badge.condition(state);
    const pct = isUnlocked ? 100 : Math.min(100, Math.round((current / target) * 100));
    const dateStr = unlockedAt
      ? new Date(unlockedAt).toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
      : '—';

    document.getElementById('badge-modal-content').innerHTML = `
      <div class="badge-detail-body tier-${badge.tier}">
        <span class="badge-tier-pill">${t(`tier.${badge.tier}`)}</span>
        <div class="badge-detail-emblem" style="${isUnlocked ? '' : 'filter: grayscale(0.85) brightness(0.7)'}">
          ${renderBadgeSVG(badge, 'modal')}
        </div>
        <h3 id="badge-modal-name" class="modal-title">${escapeHtml(state.lang === 'ar' ? badge.arName : badge.enName)}</h3>
        <p class="panel-desc">${escapeHtml(state.lang === 'ar' ? badge.arDesc : badge.enDesc)}</p>
        <div class="progress-track progress-track-lg" style="margin-top:6px;">
          <div class="progress-fill ${isUnlocked ? 'progress-fill-glow' : ''}" style="width:${pct}%"></div>
        </div>
        <div class="badge-detail-stats">
          <div class="badge-stat-box">
            <span>${t('badge.status')}</span>
            <strong style="color:${isUnlocked ? 'var(--emerald-bright)' : 'var(--text-secondary)'}">
              ${isUnlocked ? t('badge.unlocked') : t('badge.locked')}
            </strong>
          </div>
          <div class="badge-stat-box">
            <span>${t('badge.reward')}</span>
            <strong class="mono-num" style="color:var(--gold)">+${badge.xpReward} XP</strong>
          </div>
          <div class="badge-stat-box">
            <span>${t('badge.progress')}</span>
            <strong class="mono-num">${isUnlocked ? target : Math.min(current, target)} / ${target}</strong>
          </div>
          <div class="badge-stat-box">
            <span>${t('badge.unlockedAt')}</span>
            <strong>${dateStr}</strong>
          </div>
        </div>
      </div>
    `;
    openModal('badge-modal');
  }

  /* --------------------------------------------------------------------------
     13. Event Listeners
     -------------------------------------------------------------------------- */
  function toggleLanguage() {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    saveState();
    renderAll();
  }

  // Navigation buttons
  document.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-view], [data-jump-view]');
    if (viewBtn) {
      e.preventDefault();
      switchView(viewBtn.dataset.view || viewBtn.dataset.jumpView);
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    const qaBtn = e.target.closest('[data-quick-action]');
    if (qaBtn) {
      const qa = QUICK_ACTIONS.find((x) => x.id === qaBtn.dataset.quickAction);
      if (qa) {
        showToast(
          state.lang === 'ar' ? `⚡ +${qa.xp} XP · ${qa.arTitle}` : `⚡ +${qa.xp} XP · ${qa.enTitle}`,
          'success'
        );
        grantXp(qa.xp, qa.arTitle, qa.enTitle, qa.category, 'xp');
      }
      return;
    }

    const completeBtn = e.target.closest('[data-complete-challenge]');
    if (completeBtn) {
      advanceChallenge(completeBtn.dataset.completeChallenge, true);
      return;
    }

    const stepBtn = e.target.closest('[data-step-challenge]');
    if (stepBtn) {
      advanceChallenge(stepBtn.dataset.stepChallenge, false);
      return;
    }

    const delBtn = e.target.closest('[data-delete-challenge]');
    if (delBtn) {
      deleteChallenge(delBtn.dataset.deleteChallenge);
      return;
    }

    const catChip = e.target.closest('[data-challenge-cat]');
    if (catChip) {
      challengeCategoryFilter = catChip.dataset.challengeCat;
      renderChallenges();
      return;
    }

    const tierChip = e.target.closest('[data-badge-tier]');
    if (tierChip) {
      badgeTierFilter = tierChip.dataset.badgeTier;
      renderBadges();
      return;
    }

    const actChip = e.target.closest('[data-act-type]');
    if (actChip) {
      activityTypeFilter = actChip.dataset.actType;
      renderActivities();
      return;
    }

    const badgeBtn = e.target.closest('[data-open-badge]');
    if (badgeBtn) {
      openBadgeDetail(badgeBtn.dataset.openBadge);
      return;
    }

    const avatarChoice = e.target.closest('[data-pick-avatar]');
    if (avatarChoice) {
      state.profile.avatar = avatarChoice.dataset.pickAvatar;
      saveState();
      renderPlayerAndStats();
      renderSettings();
      return;
    }

    // Close modal when clicking directly on backdrop
    if (e.target.classList.contains('modal-backdrop')) {
      e.target.classList.add('hidden');
    }
  });

  // Topbar / Sidebar controls
  document.getElementById('mobile-menu-btn').addEventListener('click', openSidebar);
  document.getElementById('sidebar-close-btn').addEventListener('click', closeSidebar);
  document.getElementById('sidebar-backdrop').addEventListener('click', closeSidebar);

  document.getElementById('lang-toggle-btn').addEventListener('click', toggleLanguage);
  document.getElementById('settings-lang-btn').addEventListener('click', toggleLanguage);

  const toggleSound = () => {
    state.sound = !state.sound;
    saveState();
    renderPlayerAndStats();
    renderSettings();
  };
  document.getElementById('sound-toggle-btn').addEventListener('click', toggleSound);
  document.getElementById('settings-sound-switch').addEventListener('click', toggleSound);

  // Open Log modal buttons
  ['sidebar-log-btn', 'hero-log-btn', 'mobile-fab-log'].forEach((id) => {
    document.getElementById(id).addEventListener('click', () => {
      document.getElementById('log-title-input').value = '';
      openModal('log-modal');
    });
  });

  // Log achievement form submit
  document.getElementById('log-achievement-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('log-title-input').value.trim();
    const category = document.getElementById('log-category-select').value;
    const xp = Number(document.getElementById('log-xp-select').value) || 60;
    if (!title) return;
    closeModal('log-modal');
    showToast(`⚡ +${xp} XP · ${title}`, 'success');
    grantXp(xp, title, title, category, 'xp');
  });

  // New custom challenge modal & submit
  document.getElementById('open-new-challenge-btn').addEventListener('click', () => {
    document.getElementById('challenge-title-input').value = '';
    document.getElementById('challenge-target-input').value = '1';
    openModal('challenge-modal');
  });

  document.getElementById('new-challenge-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('challenge-title-input').value.trim();
    const category = document.getElementById('challenge-category-select').value;
    const difficulty = document.getElementById('challenge-difficulty-select').value;
    const target = Math.max(1, Math.min(10, Number(document.getElementById('challenge-target-input').value) || 1));
    if (!title) return;

    state.dailyChallenges.unshift({
      id: createId('ch'),
      key: createId('custom'),
      ar: title,
      en: title,
      category,
      difficulty,
      xp: DIFF_XP_MAP[difficulty] || 85,
      progress: 0,
      target,
      completed: false,
      custom: true,
    });
    state.stats.customChallengesCreated += 1;
    closeModal('challenge-modal');
    showToast(state.lang === 'ar' ? 'تمت إضافة التحدي المخصص' : 'Custom challenge added', 'info');
    evaluateAchievements();
    saveState();
    renderAll();
  });

  // Refresh today's preset challenges
  document.getElementById('simulate-new-day-btn').addEventListener('click', () => {
    state.dayShuffleOffset += 1;
    const customKeep = state.dailyChallenges.filter((c) => c.custom);
    state.dailyChallenges = [...generateDailyChallenges(getTodayKey(), state.dayShuffleOffset), ...customKeep];
    saveState();
    renderAll();
    showToast(state.lang === 'ar' ? 'تم تجديد قائمة تحديات اليوم' : 'Today’s challenge set refreshed', 'info');
  });

  // Badge status segmented filter & search
  document.getElementById('badge-status-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    badgeStatusFilter = btn.dataset.status;
    renderBadges();
  });

  document.getElementById('badge-search-input').addEventListener('input', (e) => {
    badgeSearchQuery = e.target.value;
    renderBadges();
  });

  // Celebration overlay button
  document.getElementById('celebration-close-btn').addEventListener('click', showNextCelebration);

  // Profile form submit
  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profile-name-input').value.trim();
    if (!name) return;
    state.profile.name = name;
    saveState();
    renderPlayerAndStats();
    showToast(state.lang === 'ar' ? 'تم حفظ الملف الشخصي بنجاح' : 'Profile updated successfully', 'success');
  });

  // Export JSON backup
  document.getElementById('export-data-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `achievement-world-backup-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(state.lang === 'ar' ? 'تم تصدير النسخة الاحتياطية' : 'Backup exported', 'success');
  });

  // Import JSON backup
  document.getElementById('import-data-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (typeof parsed.xp !== 'number' || !Array.isArray(parsed.dailyChallenges)) {
          throw new Error('Invalid backup');
        }
        state = { ...createDefaultState(), ...parsed };
        saveState();
        renderAll();
        showToast(state.lang === 'ar' ? 'تم استيراد البيانات بنجاح' : 'Backup restored successfully', 'success');
      } catch {
        showToast(state.lang === 'ar' ? 'ملف النسخة الاحتياطية غير صالح' : 'Invalid backup file', 'info');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  // Reset confirmation modal
  document.getElementById('reset-data-btn').addEventListener('click', () => openModal('confirm-modal'));
  document.getElementById('confirm-reset-btn').addEventListener('click', () => {
    const lang = state.lang;
    state = createDefaultState();
    state.lang = lang;
    saveState();
    closeModal('confirm-modal');
    renderAll();
    showToast(lang === 'ar' ? 'تمت إعادة ضبط جميع البيانات' : 'All progress has been reset', 'info');
  });

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
      closeSidebar();
    }
  });

  // Initial render + live midnight reset countdown ticker
  renderAll();
  setInterval(updateResetCountdown, 1000);
})();
