export const languages = [
  { code: "la", label: "Latina" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "简体中文" },
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
  { code: "es", label: "Español" },
  { code: "el", label: "Ελληνικά" },
  { code: "ru", label: "Русский" },
  { code: "ko", label: "한국어" },
  { code: "hi", label: "हिन्दी" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "uk", label: "Українська" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "ms", label: "Bahasa Melayu" },
  { code: "it", label: "Italiano" },
  { code: "de", label: "Deutsch" },
  { code: "nl", label: "Nederlands" },
  { code: "sv", label: "Svenska" },
  { code: "da", label: "Dansk" },
  { code: "cs", label: "Čeština" },
  { code: "fr", label: "Français" },
  { code: "pl", label: "Polski" },
  { code: "fa", label: "فارسی" },
  { code: "he", label: "עברית" },
  { code: "arz", label: "مصرى" },
  { code: "hu", label: "Magyar" },
  { code: "fi", label: "Suomi" },
  { code: "no", label: "Norsk" },
  { code: "ur", label: "اردو" },
  { code: "bn", label: "বাংলা" },
  { code: "ta", label: "தமிழ்" },
  { code: "uz", label: "Oʻzbekcha" },
  { code: "ky", label: "Кыргызча" },
  { code: "mn", label: "Монгол" },
  { code: "th", label: "ไทย" },
  { code: "tr", label: "Türkçe" },
  { code: "kk", label: "Қазақша" },
  { code: "ar", label: "العربية" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "lzh", label: "文言文", autoDetect: false },
  { code: "sa", label: "संस्कृतम्", autoDetect: false },
  { code: "grc", label: "Ἑλληνικὴ ἀρχαία", autoDetect: false },
  { code: "ang", label: "Ænglisc", autoDetect: false },
  { code: "non", label: "Norrœnt mál", autoDetect: false },
  { code: "eo", label: "Esperanto", autoDetect: false }
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export function isLanguageCode(value: string): value is LanguageCode {
  return languages.some((language) => language.code === value);
}

export function languageForTag(value: string): LanguageCode | undefined {
  const tag = value.toLowerCase().replaceAll("_", "-");
  if (tag === "zh-tw" || tag === "zh-hk" || tag === "zh-mo" || tag.includes("hant")) return "zh-TW";
  const base = tag.split("-")[0];
  if (base === "nb") return "no";
  if (base === "iw") return "he";
  const language = languages.find(({ code }) => code === base);
  if (!language || ("autoDetect" in language && !language.autoDetect)) return undefined;
  return language.code;
}

export function languageForCountry(country: string): LanguageCode {
  const code = country.toUpperCase();
  if (code === "CN") return "zh";
  if (["TW", "HK", "MO"].includes(code)) return "zh-TW";
  if (code === "JP") return "ja";
  if (code === "IN") return "hi";
  if (["BR", "PT", "AO", "MZ"].includes(code)) return "pt";
  if (["ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY"].includes(code)) return "es";
  if (code === "GR" || code === "CY") return "el";
  if (["RU", "BY", "KG"].includes(code)) return code === "KG" ? "ky" : "ru";
  if (code === "KR") return "ko";
  if (code === "VN") return "vi";
  if (code === "UA") return "uk";
  if (code === "ID") return "id";
  if (["MY", "BN"].includes(code)) return "ms";
  if (code === "IT") return "it";
  if (["DE", "AT", "CH", "LI"].includes(code)) return "de";
  if (["NL", "BE", "SR"].includes(code)) return "nl";
  if (code === "SE") return "sv";
  if (code === "DK") return "da";
  if (code === "CZ") return "cs";
  if (["FR", "MC"].includes(code)) return "fr";
  if (["PL"].includes(code)) return "pl";
  if (["IR", "AF"].includes(code)) return "fa";
  if (code === "IL") return "he";
  if (code === "EG") return "arz";
  if (code === "HU") return "hu";
  if (code === "FI") return "fi";
  if (["NO", "IS"].includes(code)) return "no";
  if (code === "PK") return "ur";
  if (code === "BD") return "bn";
  if (code === "LK") return "ta";
  if (code === "UZ") return "uz";
  if (code === "MN") return "mn";
  if (code === "TH") return "th";
  if (["TR", "AZ"].includes(code)) return "tr";
  if (code === "KZ") return "kk";
  if (["SA", "AE", "QA", "KW", "BH", "OM", "JO", "IQ", "YE", "MA", "DZ", "TN", "LY", "SD"].includes(code)) return "ar";
  return "en";
}

type CommonKey = "language" | "search" | "library" | "refresh" | "loading" | "empty" | "folder" | "video" | "audio" | "image" | "file" | "download" | "play" | "pause" | "password" | "signIn" | "close" | "cancel" | "create" | "delete" | "path" | "actions" | "type" | "media" | "home" | "parent" | "settings" | "start" | "reIn" | "title" | "admin" | "recent" | "time" | "region" | "theme" | "unlock" | "wrong" | "emptyTable" | "notFound" | "source" | "target" | "save" | "configured" | "publicUrl" | "description" | "loginCopy" | "deleteConfirm" | "saved";

const commonTranslations: Partial<Record<LanguageCode, Partial<Record<CommonKey, string>>>> = {
  la: { language: "Lingua", search: "Quaerere bibliothecam", library: "Bibliotheca", refresh: "Renovare", loading: "Oneratur...", empty: "Hic index vacuus est", folder: "Index", video: "Video", audio: "Sonus", image: "Imago", file: "Tabella", download: "Deponere", play: "Ludere", pause: "Morari", password: "Tessera", signIn: "Intrare", close: "Claudere", cancel: "Abrogare", create: "Creare", delete: "Delere", path: "Semita", actions: "Actiones", type: "Genus", media: "Instrumenta", home: "Domus", parent: "Index superior", settings: "Optiones", start: "Incipe", reIn: "Ingredere iterum" },
  lzh: { language: "語", search: "搜索藏書", library: "藏書", refresh: "更之", loading: "載入中…", empty: "此目錄無物", folder: "目錄", video: "影像", audio: "音聲", image: "圖", file: "文書", download: "取之", play: "播", pause: "止", password: "密語", signIn: "入", close: "閉", cancel: "罷", create: "作", delete: "除", path: "路", actions: "事", type: "類", media: "媒", home: "家", parent: "上層目錄", settings: "設", start: "始", reIn: "復入", title: "訪客之析", admin: "管理", recent: "近事", time: "時", region: "域", theme: "易其色", unlock: "啟表", wrong: "密語誤", emptyTable: "無訪客之記", notFound: "未得", source: "原路", target: "往路", save: "記", configured: "既設之轉路", publicUrl: "公開網址", description: "使訪客往來於所掛之路。", loginCopy: "請以管理密語入，以治轉址。", deleteConfirm: "除是轉址乎？", saved: "已記。" },
  "zh-TW": { language: "語言", search: "搜尋媒體庫", library: "媒體庫", refresh: "重新整理", loading: "載入中…", empty: "此資料夾是空的", folder: "資料夾", video: "影片", audio: "音訊", image: "圖片", file: "檔案", download: "下載", play: "播放", pause: "暫停", password: "密碼", signIn: "登入", close: "關閉", cancel: "取消", create: "建立", delete: "刪除", path: "路徑", actions: "操作", type: "類型", media: "媒體", home: "首頁", parent: "上層資料夾", settings: "設定", start: "開始", reIn: "重新進入" },
  hi: { language: "भाषा", search: "लाइब्रेरी खोजें", library: "लाइब्रेरी", refresh: "रीफ़्रेश", loading: "लोड हो रहा है…", empty: "यह फ़ोल्डर खाली है", folder: "फ़ोल्डर", video: "वीडियो", audio: "ऑडियो", image: "चित्र", file: "फ़ाइल", download: "डाउनलोड", play: "चलाएँ", pause: "रोकें", password: "पासवर्ड", signIn: "साइन इन", close: "बंद करें", cancel: "रद्द करें", create: "बनाएँ", delete: "हटाएँ", path: "पथ", actions: "कार्रवाइयाँ", type: "प्रकार", media: "मीडिया", home: "होम", parent: "पैरेंट फ़ोल्डर", settings: "सेटिंग्स", start: "शुरू करें", reIn: "फिर प्रवेश करें" },
  pt: { language: "Idioma", search: "Pesquisar biblioteca", library: "Biblioteca", refresh: "Atualizar", loading: "Carregando…", empty: "Esta pasta está vazia", folder: "Pasta", video: "Vídeo", audio: "Áudio", image: "Imagem", file: "Arquivo", download: "Baixar", play: "Reproduzir", pause: "Pausar", password: "Senha", signIn: "Entrar", close: "Fechar", cancel: "Cancelar", create: "Criar", delete: "Excluir", path: "Caminho", actions: "Ações", type: "Tipo", media: "Mídia", home: "Início", parent: "Pasta superior" },
  es: { language: "Idioma", search: "Buscar en la biblioteca", library: "Biblioteca", refresh: "Actualizar", loading: "Cargando…", empty: "Esta carpeta está vacía", folder: "Carpeta", video: "Vídeo", audio: "Audio", image: "Imagen", file: "Archivo", download: "Descargar", play: "Reproducir", pause: "Pausar", password: "Contraseña", signIn: "Iniciar sesión", close: "Cerrar", cancel: "Cancelar", create: "Crear", delete: "Eliminar", path: "Ruta", actions: "Acciones", type: "Tipo", media: "Contenido", home: "Inicio", parent: "Carpeta superior" },
  el: { language: "Γλώσσα", search: "Αναζήτηση βιβλιοθήκης", library: "Βιβλιοθήκη", refresh: "Ανανέωση", loading: "Φόρτωση…", empty: "Αυτός ο φάκελος είναι κενός", folder: "Φάκελος", video: "Βίντεο", audio: "Ήχος", image: "Εικόνα", file: "Αρχείο", download: "Λήψη", play: "Αναπαραγωγή", pause: "Παύση", password: "Κωδικός πρόσβασης", signIn: "Σύνδεση", close: "Κλείσιμο", cancel: "Ακύρωση", create: "Δημιουργία", delete: "Διαγραφή", path: "Διαδρομή", actions: "Ενέργειες", type: "Τύπος", media: "Πολυμέσα", home: "Αρχική", parent: "Γονικός φάκελος" },
  ru: { language: "Язык", search: "Поиск в библиотеке", library: "Библиотека", refresh: "Обновить", loading: "Загрузка…", empty: "Эта папка пуста", folder: "Папка", video: "Видео", audio: "Аудио", image: "Изображение", file: "Файл", download: "Скачать", play: "Воспроизвести", pause: "Пауза", password: "Пароль", signIn: "Войти", close: "Закрыть", cancel: "Отмена", create: "Создать", delete: "Удалить", path: "Путь", actions: "Действия", type: "Тип", media: "Медиа", home: "Главная", parent: "Родительская папка" },
  ko: { language: "언어", search: "라이브러리 검색", library: "라이브러리", refresh: "새로고침", loading: "불러오는 중…", empty: "이 폴더는 비어 있습니다", folder: "폴더", video: "동영상", audio: "오디오", image: "이미지", file: "파일", download: "다운로드", play: "재생", pause: "일시 정지", password: "비밀번호", signIn: "로그인", close: "닫기", cancel: "취소", create: "만들기", delete: "삭제", path: "경로", actions: "작업", type: "유형", media: "미디어", home: "홈", parent: "상위 폴더" },
  vi: { language: "Ngôn ngữ", search: "Tìm trong thư viện", library: "Thư viện", refresh: "Làm mới", loading: "Đang tải…", empty: "Thư mục này trống", folder: "Thư mục", video: "Video", audio: "Âm thanh", image: "Hình ảnh", file: "Tệp", download: "Tải xuống", play: "Phát", pause: "Tạm dừng", password: "Mật khẩu", signIn: "Đăng nhập", close: "Đóng", cancel: "Hủy", create: "Tạo", delete: "Xóa", path: "Đường dẫn", actions: "Thao tác", type: "Loại", media: "Phương tiện", home: "Trang chủ", parent: "Thư mục cha" },
  uk: { language: "Мова", search: "Пошук у бібліотеці", library: "Бібліотека", refresh: "Оновити", loading: "Завантаження…", empty: "Ця папка порожня", folder: "Папка", video: "Відео", audio: "Аудіо", image: "Зображення", file: "Файл", download: "Завантажити", play: "Відтворити", pause: "Пауза", password: "Пароль", signIn: "Увійти", close: "Закрити", cancel: "Скасувати", create: "Створити", delete: "Видалити", path: "Шлях", actions: "Дії", type: "Тип", media: "Медіа", home: "Головна", parent: "Батьківська папка" },
  id: { language: "Bahasa", search: "Cari pustaka", library: "Pustaka", refresh: "Muat ulang", loading: "Memuat…", empty: "Folder ini kosong", folder: "Folder", video: "Video", audio: "Audio", image: "Gambar", file: "Berkas", download: "Unduh", play: "Putar", pause: "Jeda", password: "Kata sandi", signIn: "Masuk", close: "Tutup", cancel: "Batal", create: "Buat", delete: "Hapus", path: "Jalur", actions: "Tindakan", type: "Jenis", media: "Media", home: "Beranda", parent: "Folder induk" },
  ms: { language: "Bahasa", search: "Cari pustaka", library: "Pustaka", refresh: "Muat semula", loading: "Memuatkan…", empty: "Folder ini kosong", folder: "Folder", video: "Video", audio: "Audio", image: "Imej", file: "Fail", download: "Muat turun", play: "Main", pause: "Jeda", password: "Kata laluan", signIn: "Log masuk", close: "Tutup", cancel: "Batal", create: "Cipta", delete: "Padam", path: "Laluan", actions: "Tindakan", type: "Jenis", media: "Media", home: "Laman utama", parent: "Folder induk" },
  it: { language: "Lingua", search: "Cerca nella raccolta", library: "Raccolta", refresh: "Aggiorna", loading: "Caricamento…", empty: "Questa cartella è vuota", folder: "Cartella", video: "Video", audio: "Audio", image: "Immagine", file: "File", download: "Scarica", play: "Riproduci", pause: "Pausa", password: "Password", signIn: "Accedi", close: "Chiudi", cancel: "Annulla", create: "Crea", delete: "Elimina", path: "Percorso", actions: "Azioni", type: "Tipo", media: "Media", home: "Home", parent: "Cartella superiore" },
  de: { language: "Sprache", search: "Bibliothek durchsuchen", library: "Bibliothek", refresh: "Aktualisieren", loading: "Wird geladen…", empty: "Dieser Ordner ist leer", folder: "Ordner", video: "Video", audio: "Audio", image: "Bild", file: "Datei", download: "Herunterladen", play: "Abspielen", pause: "Pause", password: "Passwort", signIn: "Anmelden", close: "Schließen", cancel: "Abbrechen", create: "Erstellen", delete: "Löschen", path: "Pfad", actions: "Aktionen", type: "Typ", media: "Medien", home: "Startseite", parent: "Übergeordneter Ordner" },
  nl: { language: "Taal", search: "Bibliotheek doorzoeken", library: "Bibliotheek", refresh: "Vernieuwen", loading: "Laden…", empty: "Deze map is leeg", folder: "Map", video: "Video", audio: "Audio", image: "Afbeelding", file: "Bestand", download: "Downloaden", play: "Afspelen", pause: "Pauzeren", password: "Wachtwoord", signIn: "Inloggen", close: "Sluiten", cancel: "Annuleren", create: "Maken", delete: "Verwijderen", path: "Pad", actions: "Acties", type: "Type", media: "Media", home: "Startpagina", parent: "Bovenliggende map" },
  sv: { language: "Språk", search: "Sök i biblioteket", library: "Bibliotek", refresh: "Uppdatera", loading: "Läser in…", empty: "Den här mappen är tom", folder: "Mapp", video: "Video", audio: "Ljud", image: "Bild", file: "Fil", download: "Ladda ned", play: "Spela", pause: "Pausa", password: "Lösenord", signIn: "Logga in", close: "Stäng", cancel: "Avbryt", create: "Skapa", delete: "Ta bort", path: "Sökväg", actions: "Åtgärder", type: "Typ", media: "Media", home: "Hem", parent: "Överordnad mapp" },
  da: { language: "Sprog", search: "Søg i biblioteket", library: "Bibliotek", refresh: "Opdater", loading: "Indlæser…", empty: "Denne mappe er tom", folder: "Mappe", video: "Video", audio: "Lyd", image: "Billede", file: "Fil", download: "Download", play: "Afspil", pause: "Pause", password: "Adgangskode", signIn: "Log ind", close: "Luk", cancel: "Annuller", create: "Opret", delete: "Slet", path: "Sti", actions: "Handlinger", type: "Type", media: "Medier", home: "Hjem", parent: "Overordnet mappe" },
  cs: { language: "Jazyk", search: "Hledat v knihovně", library: "Knihovna", refresh: "Obnovit", loading: "Načítání…", empty: "Tato složka je prázdná", folder: "Složka", video: "Video", audio: "Zvuk", image: "Obrázek", file: "Soubor", download: "Stáhnout", play: "Přehrát", pause: "Pozastavit", password: "Heslo", signIn: "Přihlásit se", close: "Zavřít", cancel: "Zrušit", create: "Vytvořit", delete: "Smazat", path: "Cesta", actions: "Akce", type: "Typ", media: "Média", home: "Domů", parent: "Nadřazená složka" },
  fr: { language: "Langue", search: "Rechercher dans la bibliothèque", library: "Bibliothèque", refresh: "Actualiser", loading: "Chargement…", empty: "Ce dossier est vide", folder: "Dossier", video: "Vidéo", audio: "Audio", image: "Image", file: "Fichier", download: "Télécharger", play: "Lire", pause: "Pause", password: "Mot de passe", signIn: "Se connecter", close: "Fermer", cancel: "Annuler", create: "Créer", delete: "Supprimer", path: "Chemin", actions: "Actions", type: "Type", media: "Média", home: "Accueil", parent: "Dossier parent" },
  pl: { language: "Język", search: "Szukaj w bibliotece", library: "Biblioteka", refresh: "Odśwież", loading: "Wczytywanie…", empty: "Ten folder jest pusty", folder: "Folder", video: "Wideo", audio: "Audio", image: "Obraz", file: "Plik", download: "Pobierz", play: "Odtwórz", pause: "Wstrzymaj", password: "Hasło", signIn: "Zaloguj się", close: "Zamknij", cancel: "Anuluj", create: "Utwórz", delete: "Usuń", path: "Ścieżka", actions: "Działania", type: "Typ", media: "Media", home: "Strona główna", parent: "Folder nadrzędny" },
  fa: { language: "زبان", search: "جستجو در کتابخانه", library: "کتابخانه", refresh: "تازه‌سازی", loading: "در حال بارگذاری…", empty: "این پوشه خالی است", folder: "پوشه", video: "ویدئو", audio: "صدا", image: "تصویر", file: "فایل", download: "بارگیری", play: "پخش", pause: "توقف", password: "گذرواژه", signIn: "ورود", close: "بستن", cancel: "لغو", create: "ایجاد", delete: "حذف", path: "مسیر", actions: "عملیات", type: "نوع", media: "رسانه", home: "خانه", parent: "پوشهٔ والد" },
  he: { language: "שפה", search: "חיפוש בספרייה", library: "ספרייה", refresh: "רענון", loading: "בטעינה…", empty: "התיקייה ריקה", folder: "תיקייה", video: "וידאו", audio: "שמע", image: "תמונה", file: "קובץ", download: "הורדה", play: "הפעלה", pause: "השהיה", password: "סיסמה", signIn: "כניסה", close: "סגירה", cancel: "ביטול", create: "יצירה", delete: "מחיקה", path: "נתיב", actions: "פעולות", type: "סוג", media: "מדיה", home: "דף הבית", parent: "תיקיית אב" },
  arz: { language: "اللغة", search: "دور في المكتبة", library: "المكتبة", refresh: "تحديث", loading: "بيحمّل…", empty: "الفولدر ده فاضي", folder: "فولدر", video: "فيديو", audio: "صوت", image: "صورة", file: "ملف", download: "تنزيل", play: "شغّل", pause: "وقّف مؤقت", password: "كلمة السر", signIn: "دخول", close: "اقفل", cancel: "إلغاء", create: "إنشاء", delete: "امسح", path: "المسار", actions: "إجراءات", type: "النوع", media: "وسائط", home: "الرئيسية", parent: "الفولدر الأب" },
  hu: { language: "Nyelv", search: "Keresés a könyvtárban", library: "Könyvtár", refresh: "Frissítés", loading: "Betöltés…", empty: "Ez a mappa üres", folder: "Mappa", video: "Videó", audio: "Hang", image: "Kép", file: "Fájl", download: "Letöltés", play: "Lejátszás", pause: "Szünet", password: "Jelszó", signIn: "Bejelentkezés", close: "Bezárás", cancel: "Mégse", create: "Létrehozás", delete: "Törlés", path: "Útvonal", actions: "Műveletek", type: "Típus", media: "Média", home: "Kezdőlap", parent: "Szülőmappa" },
  fi: { language: "Kieli", search: "Hae kirjastosta", library: "Kirjasto", refresh: "Päivitä", loading: "Ladataan…", empty: "Tämä kansio on tyhjä", folder: "Kansio", video: "Video", audio: "Ääni", image: "Kuva", file: "Tiedosto", download: "Lataa", play: "Toista", pause: "Keskeytä", password: "Salasana", signIn: "Kirjaudu sisään", close: "Sulje", cancel: "Peruuta", create: "Luo", delete: "Poista", path: "Polku", actions: "Toiminnot", type: "Tyyppi", media: "Media", home: "Etusivu", parent: "Yläkansio" },
  no: { language: "Språk", search: "Søk i biblioteket", library: "Bibliotek", refresh: "Oppdater", loading: "Laster…", empty: "Denne mappen er tom", folder: "Mappe", video: "Video", audio: "Lyd", image: "Bilde", file: "Fil", download: "Last ned", play: "Spill av", pause: "Pause", password: "Passord", signIn: "Logg inn", close: "Lukk", cancel: "Avbryt", create: "Opprett", delete: "Slett", path: "Sti", actions: "Handlinger", type: "Type", media: "Medier", home: "Hjem", parent: "Overordnet mappe" },
  ur: { language: "زبان", search: "لائبریری تلاش کریں", library: "لائبریری", refresh: "تازہ کریں", loading: "لوڈ ہو رہا ہے…", empty: "یہ فولڈر خالی ہے", folder: "فولڈر", video: "ویڈیو", audio: "آڈیو", image: "تصویر", file: "فائل", download: "ڈاؤن لوڈ", play: "چلائیں", pause: "روکیں", password: "پاس ورڈ", signIn: "سائن اِن", close: "بند کریں", cancel: "منسوخ", create: "بنائیں", delete: "حذف کریں", path: "راستہ", actions: "کارروائیاں", type: "قسم", media: "میڈیا", home: "صفحۂ اول", parent: "والد فولڈر" },
  bn: { language: "ভাষা", search: "লাইব্রেরিতে খুঁজুন", library: "লাইব্রেরি", refresh: "রিফ্রেশ", loading: "লোড হচ্ছে…", empty: "এই ফোল্ডারটি খালি", folder: "ফোল্ডার", video: "ভিডিও", audio: "অডিও", image: "ছবি", file: "ফাইল", download: "ডাউনলোড", play: "চালান", pause: "থামান", password: "পাসওয়ার্ড", signIn: "সাইন ইন", close: "বন্ধ", cancel: "বাতিল", create: "তৈরি", delete: "মুছুন", path: "পথ", actions: "কাজ", type: "ধরন", media: "মিডিয়া", home: "হোম", parent: "ঊর্ধ্বতন ফোল্ডার" },
  ta: { language: "மொழி", search: "நூலகத்தில் தேடுக", library: "நூலகம்", refresh: "புதுப்பி", loading: "ஏற்றுகிறது…", empty: "இந்தக் கோப்புறை காலியாக உள்ளது", folder: "கோப்புறை", video: "காணொளி", audio: "ஒலி", image: "படம்", file: "கோப்பு", download: "பதிவிறக்கு", play: "இயக்கு", pause: "இடைநிறுத்து", password: "கடவுச்சொல்", signIn: "உள்நுழை", close: "மூடு", cancel: "ரத்து", create: "உருவாக்கு", delete: "நீக்கு", path: "பாதை", actions: "செயல்கள்", type: "வகை", media: "ஊடகம்", home: "முகப்பு", parent: "மேல் கோப்புறை" },
  uz: { language: "Til", search: "Kutubxonadan qidirish", library: "Kutubxona", refresh: "Yangilash", loading: "Yuklanmoqda…", empty: "Bu jild bo‘sh", folder: "Jild", video: "Video", audio: "Audio", image: "Rasm", file: "Fayl", download: "Yuklab olish", play: "Ijro etish", pause: "To‘xtatish", password: "Parol", signIn: "Kirish", close: "Yopish", cancel: "Bekor qilish", create: "Yaratish", delete: "O‘chirish", path: "Yo‘l", actions: "Amallar", type: "Tur", media: "Media", home: "Bosh sahifa", parent: "Yuqori jild" },
  ky: { language: "Тил", search: "Китепканадан издөө", library: "Китепкана", refresh: "Жаңылоо", loading: "Жүктөлүүдө…", empty: "Бул папка бош", folder: "Папка", video: "Видео", audio: "Аудио", image: "Сүрөт", file: "Файл", download: "Жүктөп алуу", play: "Ойнотуу", pause: "Тындыруу", password: "Сырсөз", signIn: "Кирүү", close: "Жабуу", cancel: "Жокко чыгаруу", create: "Түзүү", delete: "Өчүрүү", path: "Жол", actions: "Аракеттер", type: "Түрү", media: "Медиа", home: "Башкы бет", parent: "Жогорку папка" },
  mn: { language: "Хэл", search: "Сангаас хайх", library: "Сан", refresh: "Шинэчлэх", loading: "Уншиж байна…", empty: "Энэ хавтас хоосон", folder: "Хавтас", video: "Видео", audio: "Аудио", image: "Зураг", file: "Файл", download: "Татах", play: "Тоглуулах", pause: "Түр зогсоох", password: "Нууц үг", signIn: "Нэвтрэх", close: "Хаах", cancel: "Цуцлах", create: "Үүсгэх", delete: "Устгах", path: "Зам", actions: "Үйлдэл", type: "Төрөл", media: "Медиа", home: "Нүүр", parent: "Дээд хавтас" },
  th: { language: "ภาษา", search: "ค้นหาในคลัง", library: "คลังสื่อ", refresh: "รีเฟรช", loading: "กำลังโหลด…", empty: "โฟลเดอร์นี้ว่างเปล่า", folder: "โฟลเดอร์", video: "วิดีโอ", audio: "เสียง", image: "รูปภาพ", file: "ไฟล์", download: "ดาวน์โหลด", play: "เล่น", pause: "หยุดชั่วคราว", password: "รหัสผ่าน", signIn: "เข้าสู่ระบบ", close: "ปิด", cancel: "ยกเลิก", create: "สร้าง", delete: "ลบ", path: "เส้นทาง", actions: "การทำงาน", type: "ประเภท", media: "สื่อ", home: "หน้าแรก", parent: "โฟลเดอร์แม่" },
  tr: { language: "Dil", search: "Kitaplıkta ara", library: "Kitaplık", refresh: "Yenile", loading: "Yükleniyor…", empty: "Bu klasör boş", folder: "Klasör", video: "Video", audio: "Ses", image: "Görsel", file: "Dosya", download: "İndir", play: "Oynat", pause: "Duraklat", password: "Parola", signIn: "Giriş yap", close: "Kapat", cancel: "İptal", create: "Oluştur", delete: "Sil", path: "Yol", actions: "İşlemler", type: "Tür", media: "Medya", home: "Ana sayfa", parent: "Üst klasör" },
  kk: { language: "Тіл", search: "Кітапханадан іздеу", library: "Кітапхана", refresh: "Жаңарту", loading: "Жүктелуде…", empty: "Бұл бума бос", folder: "Бума", video: "Бейне", audio: "Аудио", image: "Сурет", file: "Файл", download: "Жүктеп алу", play: "Ойнату", pause: "Кідірту", password: "Құпиясөз", signIn: "Кіру", close: "Жабу", cancel: "Болдырмау", create: "Жасау", delete: "Жою", path: "Жол", actions: "Әрекеттер", type: "Түрі", media: "Медиа", home: "Басты бет", parent: "Жоғарғы бума" },
  ar: { language: "اللغة", search: "ابحث في المكتبة", library: "المكتبة", refresh: "تحديث", loading: "جارٍ التحميل…", empty: "هذا المجلد فارغ", folder: "مجلد", video: "فيديو", audio: "صوت", image: "صورة", file: "ملف", download: "تنزيل", play: "تشغيل", pause: "إيقاف مؤقت", password: "كلمة المرور", signIn: "تسجيل الدخول", close: "إغلاق", cancel: "إلغاء", create: "إنشاء", delete: "حذف", path: "المسار", actions: "الإجراءات", type: "النوع", media: "الوسائط", home: "الرئيسية", parent: "المجلد الأصل" },
  sa: { language: "भाषा", search: "सङ्ग्रहं अन्विष्य", library: "सङ्ग्रहः", refresh: "नवीकरोतु", loading: "आनीयते…", empty: "अयं सञ्चिका-कोषः रिक्तः", folder: "कोष्ठः", video: "चलच्चित्रम्", audio: "ध्वनिः", image: "चित्रम्", file: "सञ्चिका", download: "अवतारयतु", play: "चालयतु", pause: "विरमतु", password: "गुप्तशब्दः", signIn: "प्रविश", close: "पिधत्स्व", cancel: "निरस्य", create: "रचय", delete: "लोपय", path: "मार्गः", actions: "क्रियाः", type: "प्रकारः", media: "माध्यमम्", home: "गृहम्", parent: "उपरितनः कोष्ठः" },
  grc: { language: "Γλῶττα", search: "Ζήτει τὴν βιβλιοθήκην", library: "Βιβλιοθήκη", refresh: "Ἀνανέου", loading: "Φορτίζεται…", empty: "Ὁ φάκελος κενός ἐστιν", folder: "Φάκελος", video: "Βίντεον", audio: "Ἦχος", image: "Εἰκών", file: "Ἀρχεῖον", download: "Κατάγου", play: "Παῖζε", pause: "Παῦε", password: "Σύνθημα", signIn: "Εἴσιθι", close: "Κλεῖε", cancel: "Ἄκυρον", create: "Ποίει", delete: "Ἄλειφε", path: "Ὁδός", actions: "Πράξεις", type: "Εἶδος", media: "Μέσα", home: "Οἶκος", parent: "Πατρῷος φάκελος" },
  ang: { language: "Sprǣc", search: "Sēċan on bōc-horde", library: "Bōc-hord", refresh: "Ednīwian", loading: "Lǣdende…", empty: "Þes flocca is ēmtig", folder: "Flocca", video: "Frēme", audio: "Stefn", image: "Gesīen", file: "Fīl", download: "Nim adūne", play: "Pleġian", pause: "Āblinnan", password: "Duru-word", signIn: "Inn-gān", close: "Betȳnan", cancel: "Ādwǣscan", create: "Wyrcan", delete: "Ādīegan", path: "Pæð", actions: "Dǣda", type: "Cynn", media: "Mēdia", home: "Hām", parent: "Mǣg-flocca" },
  non: { language: "Tunga", search: "Leita í safni", library: "Safn", refresh: "Endurnýja", loading: "Hleð…", empty: "Þessi mappa er tóm", folder: "Mappa", video: "Mynd", audio: "Hljóð", image: "Mynd", file: "Skrá", download: "Sækja", play: "Leika", pause: "Hlé", password: "Lykilorð", signIn: "Skrá inn", close: "Loka", cancel: "Hætta við", create: "Skapa", delete: "Eyða", path: "Slóð", actions: "Aðgerðir", type: "Tegund", media: "Miðlar", home: "Heim", parent: "Yfirmappa" },
  eo: { language: "Lingvo", search: "Serĉi en biblioteko", library: "Biblioteko", refresh: "Aktualigi", loading: "Ŝargado…", empty: "Ĉi tiu dosierujo estas malplena", folder: "Dosierujo", video: "Video", audio: "Aŭdio", image: "Bildo", file: "Dosiero", download: "Elŝuti", play: "Ludi", pause: "Paŭzi", password: "Pasvorto", signIn: "Ensaluti", close: "Fermi", cancel: "Nuligi", create: "Krei", delete: "Forigi", path: "Vojo", actions: "Agoj", type: "Tipo", media: "Aŭdvidaĵoj", home: "Hejmo", parent: "Patra dosierujo" }
};

export function commonTranslation(language: LanguageCode, key: string): string | undefined {
  const value = commonTranslations[language]?.[key as CommonKey];
  if (value) return value;
  const fallback = {
    pt: { settings: "Configurações", start: "Iniciar", reIn: "Entrar novamente" }, es: { settings: "Configuración", start: "Iniciar", reIn: "Volver a entrar" },
    el: { settings: "Ρυθμίσεις", start: "Έναρξη", reIn: "Είσοδος ξανά" }, ru: { settings: "Настройки", start: "Начать", reIn: "Войти снова" }, ko: { settings: "설정", start: "시작", reIn: "다시 입장" },
    vi: { settings: "Cài đặt", start: "Bắt đầu", reIn: "Vào lại" }, uk: { settings: "Налаштування", start: "Почати", reIn: "Увійти знову" }, id: { settings: "Pengaturan", start: "Mulai", reIn: "Masuk kembali" },
    ms: { settings: "Tetapan", start: "Mula", reIn: "Masuk semula" }, it: { settings: "Impostazioni", start: "Avvia", reIn: "Rientra" }, de: { settings: "Einstellungen", start: "Starten", reIn: "Erneut öffnen" },
    nl: { settings: "Instellingen", start: "Start", reIn: "Opnieuw openen" }, sv: { settings: "Inställningar", start: "Starta", reIn: "Gå in igen" }, da: { settings: "Indstillinger", start: "Start", reIn: "Gå ind igen" },
    cs: { settings: "Nastavení", start: "Spustit", reIn: "Znovu vstoupit" }, fr: { settings: "Paramètres", start: "Démarrer", reIn: "Rentrer" }, pl: { settings: "Ustawienia", start: "Start", reIn: "Wejdź ponownie" },
    fa: { settings: "تنظیمات", start: "شروع", reIn: "ورود دوباره" }, he: { settings: "הגדרות", start: "התחלה", reIn: "כניסה מחדש" }, arz: { settings: "الإعدادات", start: "ابدأ", reIn: "ادخل تاني" },
    hu: { settings: "Beállítások", start: "Indítás", reIn: "Újbóli belépés" }, fi: { settings: "Asetukset", start: "Aloita", reIn: "Palaa sisään" }, no: { settings: "Innstillinger", start: "Start", reIn: "Gå inn igjen" },
    ur: { settings: "ترتیبات", start: "شروع کریں", reIn: "دوبارہ داخل ہوں" }, bn: { settings: "সেটিংস", start: "শুরু করুন", reIn: "আবার প্রবেশ করুন" }, ta: { settings: "அமைப்புகள்", start: "தொடங்கு", reIn: "மீண்டும் நுழை" },
    uz: { settings: "Sozlamalar", start: "Boshlash", reIn: "Qayta kirish" }, ky: { settings: "Жөндөөлөр", start: "Баштоо", reIn: "Кайра кирүү" }, mn: { settings: "Тохиргоо", start: "Эхлэх", reIn: "Дахин орох" },
    th: { settings: "การตั้งค่า", start: "เริ่ม", reIn: "เข้าใหม่" }, tr: { settings: "Ayarlar", start: "Başlat", reIn: "Yeniden gir" }, kk: { settings: "Параметрлер", start: "Бастау", reIn: "Қайта кіру" },
    ar: { settings: "الإعدادات", start: "ابدأ", reIn: "الدخول مجددًا" }, sa: { settings: "विन्यासाः", start: "आरभताम्", reIn: "पुनः प्रविशतु" }, grc: { settings: "Ῥυθμίσεις", start: "Ἄρχου", reIn: "Πάλιν εἴσιθι" },
    ang: { settings: "Gesetnyssa", start: "On-ginnan", reIn: " eft inn-gān" }, non: { settings: "Stillingar", start: "Hefja", reIn: "Ganga inn aptr" }, eo: { settings: "Agordoj", start: "Komenci", reIn: "Reeniri" },
    "zh-TW": { settings: "設定", start: "開始", reIn: "重新進入" }
  } as Partial<Record<LanguageCode, Partial<Record<CommonKey, string>>>>;
  const pageTranslations = {
    pt: { title: "Análise de visitantes", admin: "Administração", recent: "Atividade recente", time: "Hora", region: "Região", theme: "Mudar tema", unlock: "Desbloquear tabela", wrong: "Senha incorreta.", emptyTable: "Nenhuma atividade registrada.", notFound: "Não encontrado", source: "Caminho de origem", target: "Caminho de destino", save: "Adicionar / atualizar", configured: "Redirecionamentos configurados", publicUrl: "URL pública", description: "Redirecione visitantes entre caminhos montados.", loginCopy: "Entre para gerenciar redirecionamentos.", deleteConfirm: "Excluir este redirecionamento?", saved: "Salvo." },
    es: { title: "Analítica de visitantes", admin: "Administración", recent: "Actividad reciente", time: "Hora", region: "Región", theme: "Cambiar tema", unlock: "Desbloquear tabla", wrong: "Contraseña incorrecta.", emptyTable: "No hay actividad registrada.", notFound: "No encontrado", source: "Ruta de origen", target: "Ruta de destino", save: "Añadir / actualizar", configured: "Redirecciones configuradas", publicUrl: "URL pública", description: "Redirige a los visitantes entre rutas montadas.", loginCopy: "Inicia sesión para administrar las redirecciones.", deleteConfirm: "¿Eliminar esta redirección?", saved: "Guardado." },
    ru: { title: "Аналитика посетителей", admin: "Администрирование", recent: "Недавняя активность", time: "Время", region: "Регион", theme: "Сменить тему", unlock: "Открыть таблицу", wrong: "Неверный пароль.", emptyTable: "Нет записей активности.", notFound: "Не найдено", source: "Исходный путь", target: "Целевой путь", save: "Добавить / обновить", configured: "Настроенные перенаправления", publicUrl: "Публичный URL", description: "Перенаправление посетителей между путями.", loginCopy: "Войдите для управления перенаправлениями.", deleteConfirm: "Удалить это перенаправление?", saved: "Сохранено." },
    fr: { title: "Statistiques des visiteurs", admin: "Administration", recent: "Activité récente", time: "Heure", region: "Région", theme: "Changer de thème", unlock: "Déverrouiller", wrong: "Mot de passe incorrect.", emptyTable: "Aucune activité enregistrée.", notFound: "Introuvable", source: "Chemin source", target: "Chemin cible", save: "Ajouter / modifier", configured: "Redirections configurées", publicUrl: "URL publique", description: "Rediriger les visiteurs entre chemins montés.", loginCopy: "Connectez-vous pour gérer les redirections.", deleteConfirm: "Supprimer cette redirection ?", saved: "Enregistré." },
    de: { title: "Besucherstatistik", admin: "Verwaltung", recent: "Letzte Aktivitäten", time: "Zeit", region: "Region", theme: "Design wechseln", unlock: "Tabelle öffnen", wrong: "Falsches Passwort.", emptyTable: "Keine Besucheraktivität erfasst.", notFound: "Nicht gefunden", source: "Quellpfad", target: "Zielpfad", save: "Hinzufügen / aktualisieren", configured: "Konfigurierte Weiterleitungen", publicUrl: "Öffentliche URL", description: "Besucher zwischen Mount-Pfaden weiterleiten.", loginCopy: "Zum Verwalten der Weiterleitungen anmelden.", deleteConfirm: "Diese Weiterleitung löschen?", saved: "Gespeichert." },
    it: { title: "Statistiche visitatori", admin: "Amministrazione", recent: "Attività recente", time: "Ora", region: "Regione", theme: "Cambia tema", unlock: "Sblocca tabella", wrong: "Password errata.", emptyTable: "Nessuna attività registrata.", notFound: "Non trovato", source: "Percorso di origine", target: "Percorso di destinazione", save: "Aggiungi / aggiorna", configured: "Reindirizzamenti configurati", publicUrl: "URL pubblico", description: "Reindirizza i visitatori tra percorsi montati.", loginCopy: "Accedi per gestire i reindirizzamenti.", deleteConfirm: "Eliminare questo reindirizzamento?", saved: "Salvato." },
    nl: { title: "Bezoekersstatistieken", admin: "Beheer", recent: "Recente activiteit", time: "Tijd", region: "Regio", theme: "Thema wijzigen", unlock: "Tabel ontgrendelen", wrong: "Onjuist wachtwoord.", emptyTable: "Geen activiteit geregistreerd.", notFound: "Niet gevonden", source: "Bronpad", target: "Doelpad", save: "Toevoegen / bijwerken", configured: "Ingestelde omleidingen", publicUrl: "Openbare URL", description: "Leid bezoekers om tussen mountpaden.", loginCopy: "Log in om omleidingen te beheren.", deleteConfirm: "Deze omleiding verwijderen?", saved: "Opgeslagen." },
    ja: { title: "訪問者分析", admin: "管理画面", recent: "最近のアクティビティ", time: "時刻", region: "地域", theme: "テーマを切り替え", unlock: "統計を開く", wrong: "パスワードが正しくありません。", emptyTable: "訪問者の記録はありません。", notFound: "見つかりません", source: "転送元パス", target: "転送先パス", save: "追加 / 更新", configured: "設定済み転送", publicUrl: "公開 URL", description: "マウントしたパス間で訪問者を転送します。", loginCopy: "ログインして転送を管理します。", deleteConfirm: "この転送を削除しますか？", saved: "保存しました。" },
    zh: { title: "访客统计", admin: "管理后台", recent: "最近活动", time: "时间", region: "地区", theme: "切换主题", unlock: "解锁统计表", wrong: "密码错误。", emptyTable: "暂无访客活动记录。", notFound: "未找到", source: "源路径", target: "目标路径", save: "添加 / 更新", configured: "已配置的跳转", publicUrl: "公开 URL", description: "将访客从一个挂载路径跳转到另一个路径。", loginCopy: "登录后管理 URL 跳转。", deleteConfirm: "删除此跳转？", saved: "已保存。" },
    "zh-TW": { title: "訪客分析", admin: "管理後台", recent: "最近活動", time: "時間", region: "地區", theme: "切換主題", unlock: "解鎖統計", wrong: "密碼錯誤。", emptyTable: "目前沒有訪客活動。", notFound: "找不到頁面", source: "來源路徑", target: "目標路徑", save: "新增 / 更新", configured: "已設定的轉址", publicUrl: "公開 URL", description: "將訪客從一個掛載路徑轉址到另一個路徑。", loginCopy: "登入以管理 URL 轉址。", deleteConfirm: "刪除此轉址？", saved: "已儲存。" },
    la: { title: "Analytica hospitum", admin: "Administratio", recent: "Actio recens", time: "Tempus", region: "Regio", theme: "Mutare thema", unlock: "Aperire mensam", wrong: "Tessera falsa est.", emptyTable: "Nulla actio relata est.", notFound: "Non inventum", source: "Semita originis", target: "Semita destinata", save: "Addere / renovare", configured: "Translationes constitutae", publicUrl: "URL publica", description: "Hospites inter semitas appositas transfer.", loginCopy: "Ingredere ut translationes administres.", deleteConfirm: "Hanc translationem delere?", saved: "Servatum." },
    hi: { title: "आगंतुक विश्लेषण", admin: "व्यवस्थापक", recent: "हाल की गतिविधि", time: "समय", region: "क्षेत्र", theme: "थीम बदलें", unlock: "तालिका खोलें", wrong: "पासवर्ड गलत है।", emptyTable: "कोई गतिविधि दर्ज नहीं है।", notFound: "नहीं मिला", source: "स्रोत पथ", target: "लक्ष्य पथ", save: "जोड़ें / अपडेट करें", configured: "कॉन्फ़िगर किए गए रीडायरेक्ट", publicUrl: "सार्वजनिक URL", description: "माउंट पथों के बीच आगंतुकों को रीडायरेक्ट करें।", loginCopy: "रीडायरेक्ट प्रबंधित करने के लिए साइन इन करें।", deleteConfirm: "यह रीडायरेक्ट हटाएँ?", saved: "सहेजा गया।" },
    ko: { title: "방문자 분석", admin: "관리자", recent: "최근 활동", time: "시간", region: "지역", theme: "테마 변경", unlock: "통계표 열기", wrong: "비밀번호가 올바르지 않습니다.", emptyTable: "기록된 방문 활동이 없습니다.", notFound: "찾을 수 없음", source: "원본 경로", target: "대상 경로", save: "추가 / 업데이트", configured: "설정된 리디렉션", publicUrl: "공개 URL", description: "마운트 경로 사이에서 방문자를 이동합니다.", loginCopy: "리디렉션을 관리하려면 로그인하세요.", deleteConfirm: "이 리디렉션을 삭제할까요?", saved: "저장했습니다." },
    ar: { title: "إحصاءات الزوار", admin: "الإدارة", recent: "النشاط الأخير", time: "الوقت", region: "المنطقة", theme: "تغيير المظهر", unlock: "فتح الجدول", wrong: "كلمة المرور غير صحيحة.", emptyTable: "لا يوجد نشاط مسجل.", notFound: "غير موجود", source: "مسار المصدر", target: "المسار الهدف", save: "إضافة / تحديث", configured: "عمليات التحويل المضبوطة", publicUrl: "الرابط العام", description: "حوّل الزوار بين مسارات الربط.", loginCopy: "سجّل الدخول لإدارة التحويلات.", deleteConfirm: "حذف عملية التحويل هذه؟", saved: "تم الحفظ." }
  } as Partial<Record<LanguageCode, Partial<Record<CommonKey, string>>>>;
  return pageTranslations[language]?.[key as CommonKey] || fallback[language]?.[key as CommonKey];
}

export function translationsForLanguage(language: LanguageCode): Record<string, string> {
  const keys: CommonKey[] = ["language", "search", "library", "refresh", "loading", "empty", "folder", "video", "audio", "image", "file", "download", "play", "pause", "password", "signIn", "close", "cancel", "create", "delete", "path", "actions", "type", "media", "home", "parent", "settings", "start", "reIn", "title", "admin", "recent", "time", "region", "theme", "unlock", "wrong", "emptyTable", "notFound", "source", "target", "save", "configured", "publicUrl", "description", "loginCopy", "deleteConfirm", "saved"];
  return Object.fromEntries(keys.flatMap((key) => {
    const value = commonTranslation(language, key);
    return value ? [[key, value]] : [];
  }));
}

export function languageOptionsHtml(): string {
  return languages.map(({ code, label }) => `<option value="${code}">${label}</option>`).join("");
}
