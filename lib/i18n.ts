export const locales = ["en", "zh", "fr", "ar", "ru", "hi", "id", "es", "ja", "ko"] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  fr: "Français",
  ar: "العربية",
  ru: "Русский",
  hi: "हिन्दी",
  id: "Bahasa Indonesia",
  es: "Español",
  ja: "日本語",
  ko: "한국어"
};

export const rtlLocales: Locale[] = ["ar"];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDirection(locale: Locale) {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}

export const dictionary = {
  en: {
    siteName: "Emoji Atlas",
    tagline: "Global emoji search, categories, and trends for every product team.",
    search: "Search emoji, mood, keyword...",
    copied: "Copied",
    copyLabel: "Copy emoji",
    trending: "Trending",
    categories: "Categories",
    allEmoji: "All emoji",
    heroTitle: "Emoji Atlas",
    heroCopy: "A fast, multilingual emoji directory built for SEO, discovery, and one-tap copy.",
    popularNow: "Popular now",
    browseCategories: "Browse categories",
    categoryTitle: "Emoji category",
    empty: "No emoji found",
    showMore: "Show more",
    viewAll: "View all",
    footer: "Built for creators, marketers, and product teams."
  },
  zh: {
    siteName: "Emoji 图鉴",
    tagline: "面向全球用户的 emoji 搜索、分类与趋势站点。",
    search: "搜索 emoji、情绪、关键词...",
    copied: "已复制",
    copyLabel: "复制 emoji",
    trending: "趋势",
    categories: "分类",
    allEmoji: "全部 emoji",
    heroTitle: "Emoji 图鉴",
    heroCopy: "一个快速、多语言、适合 SEO 的 emoji 目录，支持一键复制。",
    popularNow: "热门趋势",
    browseCategories: "浏览分类",
    categoryTitle: "Emoji 分类",
    empty: "没有找到 emoji",
    showMore: "显示更多",
    viewAll: "查看全部",
    footer: "为创作者、营销团队与产品团队打造。"
  },
  fr: {
    siteName: "Atlas Emoji",
    tagline: "Recherche, catégories et tendances emoji pour le monde entier.",
    search: "Rechercher emoji, humeur, mot-clé...",
    copied: "Copié",
    copyLabel: "Copier l'emoji",
    trending: "Tendances",
    categories: "Catégories",
    allEmoji: "Tous les emoji",
    heroTitle: "Atlas Emoji",
    heroCopy: "Un répertoire emoji rapide, multilingue et optimisé pour le SEO.",
    popularNow: "Populaire",
    browseCategories: "Parcourir",
    categoryTitle: "Catégorie emoji",
    empty: "Aucun emoji trouvé",
    showMore: "Afficher plus",
    viewAll: "Tout voir",
    footer: "Conçu pour créateurs, marketeurs et équipes produit."
  },
  ar: {
    siteName: "أطلس الإيموجي",
    tagline: "بحث وتصنيفات واتجاهات الإيموجي لكل العالم.",
    search: "ابحث عن إيموجي أو شعور أو كلمة...",
    copied: "تم النسخ",
    copyLabel: "نسخ الإيموجي",
    trending: "الرائج",
    categories: "التصنيفات",
    allEmoji: "كل الإيموجي",
    heroTitle: "أطلس الإيموجي",
    heroCopy: "دليل إيموجي سريع ومتعدد اللغات ومحسن لمحركات البحث.",
    popularNow: "الأكثر رواجًا",
    browseCategories: "تصفح التصنيفات",
    categoryTitle: "تصنيف الإيموجي",
    empty: "لا توجد نتائج",
    showMore: "عرض المزيد",
    viewAll: "عرض الكل",
    footer: "مصمم للمبدعين والمسوقين وفرق المنتجات."
  },
  ru: {
    siteName: "Emoji Atlas",
    tagline: "Глобальный поиск, категории и тренды emoji.",
    search: "Искать emoji, настроение, ключевое слово...",
    copied: "Скопировано",
    copyLabel: "Скопировать emoji",
    trending: "Тренды",
    categories: "Категории",
    allEmoji: "Все emoji",
    heroTitle: "Emoji Atlas",
    heroCopy: "Быстрый многоязычный каталог emoji для SEO, поиска и копирования в один клик.",
    popularNow: "Популярное",
    browseCategories: "Категории",
    categoryTitle: "Категория emoji",
    empty: "Emoji не найдены",
    showMore: "Показать еще",
    viewAll: "Показать все",
    footer: "Создано для авторов, маркетологов и продуктовых команд."
  },
  hi: {
    siteName: "Emoji Atlas",
    tagline: "दुनिया के लिए emoji खोज, श्रेणियां और ट्रेंड।",
    search: "emoji, mood, keyword खोजें...",
    copied: "कॉपी हुआ",
    copyLabel: "emoji कॉपी करें",
    trending: "ट्रेंडिंग",
    categories: "श्रेणियां",
    allEmoji: "सभी emoji",
    heroTitle: "Emoji Atlas",
    heroCopy: "SEO, खोज और एक-टैप कॉपी के लिए तेज बहुभाषी emoji डायरेक्टरी।",
    popularNow: "लोकप्रिय",
    browseCategories: "श्रेणियां देखें",
    categoryTitle: "Emoji श्रेणी",
    empty: "कोई emoji नहीं मिला",
    showMore: "और दिखाएं",
    viewAll: "सभी देखें",
    footer: "क्रिएटर्स, मार्केटर्स और प्रोडक्ट टीमों के लिए।"
  },
  id: {
    siteName: "Emoji Atlas",
    tagline: "Pencarian, kategori, dan tren emoji untuk pengguna global.",
    search: "Cari emoji, suasana, kata kunci...",
    copied: "Disalin",
    copyLabel: "Salin emoji",
    trending: "Tren",
    categories: "Kategori",
    allEmoji: "Semua emoji",
    heroTitle: "Emoji Atlas",
    heroCopy: "Direktori emoji multibahasa yang cepat untuk SEO, penemuan, dan salin sekali ketuk.",
    popularNow: "Populer sekarang",
    browseCategories: "Jelajahi kategori",
    categoryTitle: "Kategori emoji",
    empty: "Emoji tidak ditemukan",
    showMore: "Tampilkan lainnya",
    viewAll: "Lihat semua",
    footer: "Dibuat untuk kreator, marketer, dan tim produk."
  },
  es: {
    siteName: "Atlas Emoji",
    tagline: "Búsqueda, categorías y tendencias emoji para todo el mundo.",
    search: "Buscar emoji, emoción, palabra...",
    copied: "Copiado",
    copyLabel: "Copiar emoji",
    trending: "Tendencias",
    categories: "Categorías",
    allEmoji: "Todos los emoji",
    heroTitle: "Atlas Emoji",
    heroCopy: "Un directorio emoji rápido, multilingüe y preparado para SEO.",
    popularNow: "Popular ahora",
    browseCategories: "Explorar categorías",
    categoryTitle: "Categoría emoji",
    empty: "No se encontraron emoji",
    showMore: "Mostrar más",
    viewAll: "Ver todo",
    footer: "Hecho para creadores, marketing y equipos de producto."
  },
  ja: {
    siteName: "Emoji Atlas",
    tagline: "世界向けの絵文字検索、カテゴリ、トレンド。",
    search: "絵文字、気分、キーワードを検索...",
    copied: "コピーしました",
    copyLabel: "絵文字をコピー",
    trending: "トレンド",
    categories: "カテゴリ",
    allEmoji: "すべての絵文字",
    heroTitle: "Emoji Atlas",
    heroCopy: "SEO と発見性、一タップコピーに最適化した多言語絵文字ディレクトリ。",
    popularNow: "人気",
    browseCategories: "カテゴリを見る",
    categoryTitle: "絵文字カテゴリ",
    empty: "絵文字が見つかりません",
    showMore: "さらに表示",
    viewAll: "すべて見る",
    footer: "クリエイター、マーケター、プロダクトチームのために。"
  },
  ko: {
    siteName: "Emoji Atlas",
    tagline: "전 세계를 위한 이모지 검색, 카테고리, 트렌드.",
    search: "이모지, 감정, 키워드 검색...",
    copied: "복사됨",
    copyLabel: "이모지 복사",
    trending: "트렌딩",
    categories: "카테고리",
    allEmoji: "모든 이모지",
    heroTitle: "Emoji Atlas",
    heroCopy: "SEO, 발견, 원탭 복사를 위한 빠른 다국어 이모지 디렉터리.",
    popularNow: "인기",
    browseCategories: "카테고리 보기",
    categoryTitle: "이모지 카테고리",
    empty: "이모지를 찾을 수 없습니다",
    showMore: "더 보기",
    viewAll: "전체 보기",
    footer: "크리에이터, 마케터, 제품팀을 위해 제작."
  }
} satisfies Record<Locale, Record<string, string>>;

export function t(locale: Locale) {
  return dictionary[locale];
}
