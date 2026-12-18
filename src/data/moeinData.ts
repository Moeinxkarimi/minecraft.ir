export type PageRoute = 'home' | 'mods' | 'advertising';

export interface ModItem {
  id: string;
  category: 'fps' | 'addon' | 'mod' | 'resource';
  categoryLabel: string;
  title: string;
  cardTitle: string;
  shortDesc: string;
  fullDesc: string;
  versionShort: string;
  versionFull: string;
  format: '.mcpack' | '.mcaddon';
  sizeDisplay: string;
  sizeFull: string;
  sizeNum: number;
  popularity: number;
  dateOrder: number;
  tags: string;
  image: string;
  imageAlt: string;
  fallbackIcon: string;
}

export interface LatestContentItem {
  id: string;
  category: 'mods' | 'pvp' | 'bedwars' | 'news';
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  fallbackIcon: string;
}

export interface AdPlan {
  id: string;
  label: string;
  homeTitle: string;
  homeDesc: string;
  archiveDesc: string;
  price: number;
  priceLabel: string;
  icon: string;
  featured?: boolean;
}

export const IMAGES = {
  heroBackdrop:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwJaAeDWgIaieoT_IiAWxxjEtVCYMyqzpeEmdQoe9oTAIwDNOQ-4Sil7cMyOsvflUgnfW5JxnV-GnQvYokUtgIwqzcWdIAlv2vPILpYm_IimTqSHyeHsysgrIFeOKm3sqatOGQNRC2U2oZeiucZyMnJ1-QaNXlCJIJiQ0x5WeAxDCgIDLvaomgxlPo0CyL4h4XY5BzTgd-PUhxApJnPf_wNmg64ls1wNnuMyhsFwLyeRQlYcpSy5eu',
  catMods:
    'https://lh3.googleusercontent.com/aida/ALJJyrCXiRXe0o-biiZctI4OwApQ1aRueijryXopli53tBnMKUO3P2PLJCdycoGhJZCu4W5Qaib_pp0ZtZsfPf7la3FKImaivHNMwDLtThLNQ2pnAjLrBKa6nVVlbhYDK0havmolRE0zzDF_sxZjY6PBS56MmiNtEVskX0MADyFk8nrfIVQ0KVtqpjdnRgkftgXQZaMDDvcEobUnbuKOvurOL3V8W4gIhQKJZSFYY7VUWuutsstt',
  catPvp:
    'https://lh3.googleusercontent.com/aida/ALJJyrASihaf7z0Sng8bavif0_kWEXVNxuV_6C3BirDLhgDyQ7ESft8Xrhs8JU3uaiMtuVaYhri9OXFIhMx6io3irsy2mN-zyA2iQuB0OSP8TwKYJVDIN8lGtw1_bB7QSMMEFfL3VCnarJHfiLpbZ3sxWLwIsZIxVpSx5R6GTZFVmHW3lSszxX2cM6pWn4LAKTOzWyI1OElagQt30E3i_vNgD_A_WJPdwJVtxXPIaJXYfbpGXfk',
  catBedwars:
    'https://lh3.googleusercontent.com/aida/ALJJyrC36asKxJ5NgScsXItm9i0FJHbLFCun9P-uoO5gik_1rISUeQS1HBdH6fnwIqpLgToNuvk3AJ3T8tBILih3b0K4uSdvLfo4PUn-RHYcertceM6snWWSjgYpGCfJnmMMBEmUzIdTUVMFLVi9-J6VdxvLaPzTgt4lYDSA1cJgpj_gk6mr0Z_ijXgdLz6WAc0XLTS_zFCvFVhYr7Eq0Np76kN7bOoTCeCBwRZE5Bf166e7tChMI2Io',
  catVideos:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqDxtAM08Bqzw0t9lp-ruBKzcSD0yNSBSwI4s3TSGmZ4uQnVq3f8Wib_Fecn8h03MiTpWYNtzJAI_nwLylbFIDZE2lttaMizC_PfLnbWShbKu0a4AxXaqycLAHW-97eWtnhpi5Aj0piF5Cr56e72o4DwecGjgZG4L9BD_MlZJFXX_Q-N2BJ0HQS0Iy7eQrcNG1e3eiOmSMLlMBaIp7-t2vIyCtZeHpsqPor4l1pSVqORfOyvE',
  promoCommunity:
    'https://lh3.googleusercontent.com/aida/ALJJyrBCFlHlkbzNNDYBV0Ore-UmYDpze8WXSvcVa3wMnn0g1F38bDt6yrtQKeFpEhXxQqMmKmcY3K1ysQJCtnTAny3cu9QCmALNJHvKFUGOm0qA3bo19V9Ius115rn_piSqO06WyWYOMGrpCWbM-dyRkbI6APDCy1Ps1GDh0_rtfEoeVHAGetewrWFJqVjc4mnGVIlAVk2uMaaJVrzVIwUDIzSAee9VEPO4XDmqQdXNqJqjoHVuIrVCJfvSVe0',
  modMobs:
    'https://lh3.googleusercontent.com/aida/ALJJyrCRmcmqyENH0GY07VwOZHtT8vocJg6fsF5QukzsjYPhon7p6Rid9L_0SkVy24I4_jfotjOm9gWsWCKXLIzhUFy34wyPjt2gHJesIeB8U0VG0yZMd8gdgv67M-iEJZoHV3pxXVNoqloS5zs-1hGzrhEGOIRDQe3p1bEhJrzVn9_pYcQgdyVa3pZHGmPwUJsGlzsNu-ud93-QfJWGJzpacXlwz7R1q_2EC0yf1TOAjrlNdsFT',
  modArmor:
    'https://lh3.googleusercontent.com/aida/ALJJyrCDFLdaDnwU6VTDd7bkTk2Xb_bcVsNUN9qMJU_W_N0U8g_bVFjgkwhwhdsKaxCBpMRoN9dcu64nqU4EdHhNHvZU-P-Iw9Cu_-SLGrvQ8cun4IBtACBJ23FAKf4EBr3GhbOZRzGC_acOs_NLCEGzv8BDEWPAXBOd11StUkspCjjCP5PJ1TOQ5VnDHx-vQBagiC_67NJrQlaOgeXu2_lW4iZAhQzPduhJ3fQtavQbs51FG_P_',
  modShader:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzuQDQ005EKyZlbJop1ar8DKxvJKgPtGZlhj836QUioizJMnb6YlJLgweM5N54TEl7evcWtJNCziJv4tzeMUTrzu9NcBxjIk-dUwvMSC8yw0UW7Tc3P5VWCx-UVX2bBnZi7Pbr3Z1epPUb9S6tNGsIIl1U9RJwkH-BOoGFWEUJ_5K_aY6evurBoNFKSZyn09cKZ5L7v1DJeV6CIRBom_gl47wv16CS8wgkK-6ibU0gxI77S8s',
  modDungeons:
    'https://lh3.googleusercontent.com/aida/ALJJyrDsTLmKtHNHVxkViwV59xR4Qgn4j5ZoS5xvarAzivp4LcbHKPlBjyYayctbq_cYmsn0TI5EDNv_73kE-DR0r6v8TtPz4mjlqV9XBF7rM_lIq3wV9CRRZLa6fsF_4AJo3vawpWdDO-g8_VgUWByUM94Mnk-4WZmmGEjVg77X44Unfe6aYM3ALgXCWaxGhbDkVnHVtP1hTmsz40AQpBfrk63hxIqIkW6SnZ8_ltZ31x_jJVh5aFimqg',
} as const;

export const FEATURES = [
  {
    icon: 'extension',
    title: 'مودهای متنوع',
    description: 'معرفی مودها و Add-onهای کاربردی.',
  },
  {
    icon: 'speed',
    title: 'بهینه‌سازی موبایل',
    description: 'پک‌های کاهش لگ و بهبود عملکرد بازی.',
    balance: true,
  },
  {
    icon: 'swords',
    title: 'محتوای PvP',
    description: 'آموزش مبارزه و تنظیمات کاربردی.',
  },
  {
    icon: 'school',
    title: 'آموزش تخصصی',
    description: 'راهنمای نصب و بررسی مودها.',
  },
  {
    icon: 'forum',
    title: 'کامیونیتی فعال',
    description: 'ارتباط با علاقه‌مندان ماینکرفت.',
  },
];

export const LATEST_CONTENT: LatestContentItem[] = [
  {
    id: 'latest-mods',
    category: 'mods',
    badge: 'جدیدترین مودها',
    title: 'پک‌های بقا و Add-onهای جدید Bedrock',
    description: 'معرفی مودهای تست‌شده روی موبایل همراه با فایل .mcaddon و راهنمای فعال‌سازی.',
    image: IMAGES.catMods,
    imageAlt: 'جدیدترین مودهای ماینکرفت بدراک',
    href: 'https://moeinxkarimi.github.io/minecraft.ir/mods/',
    fallbackIcon: 'extension',
  },
  {
    id: 'latest-pvp',
    category: 'pvp',
    badge: 'آموزش PvP',
    title: 'پک‌های سبک و تنظیمات HUD لمسی',
    description: 'افزایش دقت ضربه، کاهش لگ در درگیری‌ها و چیدمان حرفه‌ای دکمه‌های موبایل.',
    image: IMAGES.catPvp,
    imageAlt: 'آموزش‌های PvP موبایل',
    href: 'https://rubika.ir/Moein_x_karimi',
    fallbackIcon: 'swords',
  },
  {
    id: 'latest-bedwars',
    category: 'bedwars',
    badge: 'ویدیوهای BedWars',
    title: 'بریج زدن سریع و تاکتیک دفاع از تخت',
    description: 'ویدیوهای گیم‌پلی و ترفندهای کاربردی برای بردهای پیاپی در مینی‌گیم‌های بدراک.',
    image: IMAGES.catBedwars,
    imageAlt: 'ویدیوهای BedWars',
    href: 'https://rubika.ir/Moein_x_karimi',
    fallbackIcon: 'sports_esports',
  },
  {
    id: 'latest-news',
    category: 'news',
    badge: 'اخبار و آپدیت‌ها',
    title: 'بهینه‌سازی FPS و سازگاری نسخه‌ها',
    description: 'اطلاع‌رسانی آپدیت‌های جدید Minecraft Bedrock و تنظیمات روان‌تر شدن بازی در موبایل.',
    image: IMAGES.catVideos,
    imageAlt: 'اخبار و آپدیت‌های ماینکرفت',
    href: 'https://rubika.ir/Moein_x_karimi',
    fallbackIcon: 'speed',
  },
];

export const MODS_ARCHIVE: ModItem[] = [
  {
    id: 'bedrock-boost',
    category: 'fps',
    categoryLabel: 'کاهش لگ و FPS',
    title: 'پک کاهش لگ و افزایش FPS (Bedrock Boost)',
    cardTitle: 'پک کاهش لگ Bedrock Boost',
    shortDesc: 'حذف ذرات سنگین و بهینه‌سازی رندر چانک‌ها برای اجرای روان‌تر بازی روی گوشی‌های میان‌رده و اقتصادی.',
    fullDesc:
      'این پک با کاهش افکت‌های سنگین باران، دود و بهینه‌سازی رندر بافت‌ها، افت فریم در مبارزات PvP و سرورهای شلوغ BedWars را به حداقل می‌رساند.',
    versionShort: 'v1.21+ • ۴.۲ MB',
    versionFull: '۱.۲۱ و بالاتر',
    format: '.mcpack',
    sizeDisplay: '۴.۲ MB',
    sizeFull: '۴.۲ مگابایت',
    sizeNum: 4.2,
    popularity: 98,
    dateOrder: 6,
    tags: 'fps لگ بهینه سازی سرعت فریم ریت موبایل ضعیف',
    image: IMAGES.catVideos,
    imageAlt: 'پک کاهش لگ و افزایش FPS در ماینکرفت موبایل',
    fallbackIcon: 'speed',
  },
  {
    id: 'mythic-mobs',
    category: 'addon',
    categoryLabel: 'Add-on ماب و باس',
    title: 'Add-on باس‌ها و ماب‌های افسانه‌ای (Mythic Mobs)',
    cardTitle: 'Add-on باس‌های افسانه‌ای',
    shortDesc: 'اضافه‌شدن ۸ باس جدید با انیمیشن اختصاصی، حملات ویژه و غنیمت‌های نادر در بایوم‌های تاریک.',
    fullDesc:
      'شامل ۸ باس‌فایت چالش‌برانگیز با هوش مصنوعی پیشرفته، افکت‌های صوتی اختصاصی و آیتم‌های ویژه پس از شکست هر باس.',
    versionShort: 'v1.21.40+ • ۱۸.۵ MB',
    versionFull: '۱.۲۱.۴۰ و بالاتر',
    format: '.mcaddon',
    sizeDisplay: '۱۸.۵ MB',
    sizeFull: '۱۸.۵ مگابایت',
    sizeNum: 18.5,
    popularity: 94,
    dateOrder: 5,
    tags: 'addon باس ماب هیولا مبارزه غار ابسیدین',
    image: IMAGES.modMobs,
    imageAlt: 'Add-on باس‌ها و ماب‌های افسانه‌ای در ماینکرفت بدراک',
    fallbackIcon: 'skull',
  },
  {
    id: 'crimson-armory',
    category: 'mod',
    categoryLabel: 'مود گیم‌پلی',
    title: 'مود سلاح‌ها و زره‌های پیشرفته (Crimson Armory)',
    cardTitle: 'مود سلاح‌های Crimson Armory',
    shortDesc: 'بیش از ۱۵ شمشیر، سپر و ست زره قابل ساخت در میز کرفتینگ با افکت‌های مبارزه‌ای متعادل برای بقا.',
    fullDesc:
      'تمامی سلاح‌ها و زره‌های جدید از طریق دستور ساخت مشخص در حالت Survival قابل دسترسی هستند و بدون نیاز به فعال‌سازی کدهای پیچیده اجرا می‌شوند.',
    versionShort: 'v1.21+ • ۱۲.۸ MB',
    versionFull: '۱.۲۱ و بالاتر',
    format: '.mcaddon',
    sizeDisplay: '۱۲.۸ MB',
    sizeFull: '۱۲.۸ مگابایت',
    sizeNum: 12.8,
    popularity: 91,
    dateOrder: 4,
    tags: 'مود سلاح شمشیر زره ندرایت pvp مبارزه',
    image: IMAGES.modArmor,
    imageAlt: 'مود سلاح‌ها و زره‌های پیشرفته Crimson Armory',
    fallbackIcon: 'swords',
  },
  {
    id: 'obsidian-lite',
    category: 'resource',
    categoryLabel: 'شیدر و ریسورس‌پک',
    title: 'شیدر سبک موبایل (Obsidian Lite Shader)',
    cardTitle: 'شیدر سبک Obsidian Lite',
    shortDesc: 'بازتاب طبیعی آب، آسمان سه‌بعدی و نور گرم مشعل‌ها با کمترین مصرف باتری و سازگاری با RenderDragon.',
    fullDesc:
      'طراحی‌شده اختصاصی برای موتور گرافیکی RenderDragon در اندروید و iOS تا بدون داغ شدن گوشی، نورپردازی و سایه‌های جذابی تجربه کنید.',
    versionShort: 'v1.20–1.21 • ۹.۴ MB',
    versionFull: '۱.۲۰ تا ۱.۲۱',
    format: '.mcpack',
    sizeDisplay: '۹.۴ MB',
    sizeFull: '۹.۴ مگابایت',
    sizeNum: 9.4,
    popularity: 96,
    dateOrder: 3,
    tags: 'شیدر ریسورس پک نورپردازی آب سایه گرافیک موبایل',
    image: IMAGES.modShader,
    imageAlt: 'شیدر سبک موبایل Obsidian Lite Shader',
    fallbackIcon: 'wb_twilight',
  },
  {
    id: 'smart-survival',
    category: 'mod',
    categoryLabel: 'مود گیم‌پلی',
    title: 'مود بقا و ساخت‌وساز هوشمند (Smart Survival)',
    cardTitle: 'مود ابزار بقا Smart Survival',
    shortDesc: 'قطع یک‌جای درختان، مرتب‌سازی خودکار چست‌ها و نمایش دوام ابزار روی صفحه برای بازی سریع‌تر.',
    fullDesc:
      'ابزارهای کاربردی برای دنیای Survival که بدون تغییر در بالانس اصلی بازی، سرعت جمع‌آوری منابع و مدیریت صندوق‌ها را چند برابر می‌کند.',
    versionShort: 'v1.21+ • ۶.۷ MB',
    versionFull: '۱.۲۱ و بالاتر',
    format: '.mcaddon',
    sizeDisplay: '۶.۷ MB',
    sizeFull: '۶.۷ مگابایت',
    sizeNum: 6.7,
    popularity: 87,
    dateOrder: 2,
    tags: 'مود بقا سوروایول ابزار ماین درخت سریع ساخت و ساز',
    image: IMAGES.catMods,
    imageAlt: 'مود بقا و ساخت‌وساز هوشمند Smart Survival',
    fallbackIcon: 'construction',
  },
  {
    id: 'hidden-dungeons',
    category: 'addon',
    categoryLabel: 'Add-on ماب و باس',
    title: 'Add-on دانجن‌ها و گنجینه‌های مخفی (Hidden Dungeons)',
    cardTitle: 'Add-on دانجن‌های مخفی',
    shortDesc: 'ساختارهای زیرزمینی جدید، تله‌های ردستونی و صندوق‌های گنج در دنیای Overworld و Nether.',
    fullDesc:
      'بیش از ۱۲ دانجن تصادفی را به نقشه دنیای شما اضافه می‌کند که هر کدام دارای نگهبانان ویژه، اتاق‌های مخفی و جوایز ارزشمند هستند.',
    versionShort: 'v1.21.20+ • ۲۲.۱ MB',
    versionFull: '۱.۲۱.۲۰ و بالاتر',
    format: '.mcaddon',
    sizeDisplay: '۲۲.۱ MB',
    sizeFull: '۲۲.۱ مگابایت',
    sizeNum: 22.1,
    popularity: 89,
    dateOrder: 1,
    tags: 'addon دانجن غار گنج استراکچر ماجراجویی بدراک',
    image: IMAGES.modDungeons,
    imageAlt: 'Add-on دانجن‌ها و گنجینه‌های مخفی',
    fallbackIcon: 'castle',
  },
];

export const RUBIKA_EXTRA_LINK_PRICE = 20000;

export const AD_PLANS: AdPlan[] = [
  {
    id: '3h',
    label: '۳ ساعت',
    homeTitle: '۳ ساعت انتشار',
    homeDesc: 'مناسب اطلاع‌رسانی سریع و تست بازدهی',
    archiveDesc: 'انتشار بنر تبلیغاتی به مدت ۳ ساعت در کانال رسمی MOEIN.',
    price: 20000,
    priceLabel: '۲۰٬۰۰۰ تومان',
    icon: 'schedule',
  },
  {
    id: '6h',
    label: '۶ ساعت',
    homeTitle: '۶ ساعت انتشار',
    homeDesc: 'نمایش متعادل در بازه اوج بازدید',
    archiveDesc: 'انتشار بنر تبلیغاتی به مدت ۶ ساعت در کانال رسمی MOEIN.',
    price: 30000,
    priceLabel: '۳۰٬۰۰۰ تومان',
    icon: 'schedule',
  },
  {
    id: '10h',
    label: '۱۰ ساعت',
    homeTitle: '۱۰ ساعت انتشار',
    homeDesc: 'پوشش کامل روزانه برای کانال و سرور',
    archiveDesc: 'انتشار بنر تبلیغاتی به مدت ۱۰ ساعت با بازدهی مناسب روزانه.',
    price: 60000,
    priceLabel: '۶۰٬۰۰۰ تومان',
    icon: 'schedule',
  },
  {
    id: '24h',
    label: '۲۴ ساعت',
    homeTitle: '۲۴ ساعت انتشار',
    homeDesc: 'یک شبانه‌روز کامل در معرض دید اعضا',
    archiveDesc: 'یک شبانه‌روز کامل نمایش بنر در کانال برای جذب حداکثری مخاطب.',
    price: 100000,
    priceLabel: '۱۰۰٬۰۰۰ تومان',
    icon: 'today',
  },
  {
    id: '48h',
    label: '۴۸ ساعت',
    homeTitle: '۴۸ ساعت انتشار',
    homeDesc: 'دو روز تبلیغ مستمر برای پروژه‌ها',
    archiveDesc: 'دو روز کامل تبلیغ مداوم برای معرفی سرورها، کانال‌ها و پروژه‌ها.',
    price: 150000,
    priceLabel: '۱۵۰٬۰۰۰ تومان',
    icon: 'date_range',
  },
  {
    id: '7d',
    label: 'ویژه • ۷ روز',
    homeTitle: 'ویژه • ۷ روز',
    homeDesc: 'یک هفته کامل نمایش بنر در کامیونیتی MOEIN برای بیشترین بازدهی سرورهای ماینکرفت، کانال‌های روبیکا و پروژه‌های گیمینگ.',
    archiveDesc: 'پلن ویژه هفتگی برای بیشترین دیده شدن در کامیونیتی ماینکرفت موبایل.',
    price: 200000,
    priceLabel: '۲۰۰٬۰۰۰ تومان',
    icon: 'workspace_premium',
    featured: true,
  },
];

export const toPersianDigits = (num: number): string => num.toLocaleString('fa-IR');
