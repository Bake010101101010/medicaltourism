import React, { useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Check, Globe, Shield, Sparkles, Stethoscope, Timer,
  Phone, Mail, MapPin, Upload, MessageSquare, FileText, HeartPulse,
  Activity, Calendar, CreditCard, Languages, ChevronRight, Menu, X
} from "lucide-react";

import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

/** i18n resources (RU/EN) */
const resources = {
  en: { translation: {
    brand: { title: "NNMC International", subtitle: "Medical Travel · Oncology" },
    nav: { home: "Home", programs: "Programs", how: "How it works", doctors: "Doctors", apply: "Apply" },
    common: {
      startCase: "Start case", submitCase: "Submit case", learn: "Learn",
      trustFactors: "Trust factors", responseTime: "24–48h medical response",
      privacy: "Privacy · Terms · Medical disclaimer", contact: "Contact",
      quickActions: "Quick actions", howItWorks: "How it works"
    },
    hero: {
      pill: "24–48h medical response",
      title1: "International oncology care in Kazakhstan —",
      title2: "fast, coordinated, predictable.",
      desc: "Submit your case, receive a physician-led plan and estimate, then travel for diagnostics and treatment with full international patient support.",
      btn1: "Start case", btn2: "See process",
      mini1: "Data protection", mini2: "EN / RU", mini3: "Priority scheduling",
      stat1t: "3–5 days", stat1s: "Diagnostic packages",
      stat2t: "Tumor board", stat2s: "Multidisciplinary review",
      stat3t: "Transparent", stat3s: "Estimate ranges",
      stat4t: "Concierge", stat4s: "Travel & translator",
      soTitle: "Second opinion (online)", soDesc: "Upload records — receive a physician-led summary and next steps.",
      soBtn1: "Upload case", soBtn2: "Programs"
    },
    home: {
      whyEyebrow: "Why NNMC",
      whyTitle: "A modern international patient experience",
      whySub: "Designed for predictable timelines, coordinated care, and secure medical document handling.",
      journeyTitle: "Typical patient journey",
      readyTitle: "Ready to start?",
      readyDesc: "Create a case in under 5 minutes. You’ll receive a response from the International Patient Center.",
      supportTitle: "International support",
      supportDesc: "Coordinator · translator · travel desk · finance manager."
    },
    journey: {
      s1t: "Upload case", s1d: "Medical records, scans, pathology, labs.",
      s2t: "Physician review", s2d: "Triage + plan + estimate within 24–48h.",
      s3t: "Travel & diagnostics", s3d: "3–5 day package with coordinator + translator.",
      s4t: "Treatment", s4d: "Surgery / chemo / radiation with follow-up."
    },
    features: {
      t1: "Fast coordination", d1: "International patient center replies within 24–48 hours and builds a plan + timeline.",
      t2: "Physician-led review", d2: "Case triage, diagnostics plan, and treatment scenarios prepared by specialists.",
      t3: "Secure medical data", d3: "Role-based access, audit logs, and encrypted storage for uploaded documents.",
      t4: "Priority scheduling", d4: "Reserved slots for diagnostics packages and treatment pathways.",
      t5: "Single point of contact", d5: "Coordinator + translator + financial manager aligned in one workflow.",
      t6: "Travel ready", d6: "Support with invitation, airport pickup, hotel, and recovery travel partners."
    },
    trust: { sub: "Built for patients from USA, Europe and China", c1: "Multidisciplinary boards", c2: "Transparent estimates", c3: "International translators", c4: "End-to-end coordination" },
    faq: {
      eyebrow: "FAQ", title: "Questions patients usually ask", sub: "Built for USA/Europe/China with a predictable process.",
      q1: "How fast will you respond?", a1: "The International Patient Center typically replies within 24–48 hours after you submit the case.",
      q2: "Can I get an online second opinion only?", a2: "Yes. You can request a physician-led second opinion with suggested diagnostics and treatment scenarios.",
      q3: "How do you handle medical documents?", a3: "Upload files to your secure portal. Access is role-based and every action is recorded (audit log).",
      q4: "Do you help with travel and translators?", a4: "Yes. Coordinators can arrange translators, airport pickup, hotel, and recovery travel partners."
    },
    programs: {
      eyebrow: "Programs", title: "Choose the pathway that fits your case",
      sub: "Start with an online review, then travel for diagnostics or treatment with coordinated scheduling.",
      p1: "Online second opinion", p1b: "Remote",
      p2: "Fast diagnostics package", p2b: "3–5 days",
      p3: "Treatment pathway", p3b: "In-person",
      p4: "Recovery travel", p4b: "Optional",
      startWithThis: "Start with this",
      notSureTitle: "Not sure which program fits?",
      notSureDesc: "Submit your case — our team will triage and recommend the best path."
    },
    how: {
      eyebrow: "Process", title: "A predictable patient journey",
      sub: "Designed for international patients — fast response, secure documents, and end-to-end coordination.",
      startIn5: "Start in 5 minutes", startIn5sub: "Upload your case and we’ll guide the next steps.", step: "Step",
      s1t: "Submit your case", s1d: "Provide diagnosis, symptoms, and upload medical records (PDF / scans).",
      s2t: "Medical triage", s2d: "Coordinator checks completeness and assigns the right specialist team.",
      s3t: "Physician plan + estimate", s3d: "You receive a plan (diagnostics/treatment) with timeline and a transparent estimate range.",
      s4t: "Deposit & travel", s4d: "We reserve slots. Travel desk supports invitation, pickup, hotel, translator.",
      s5t: "Diagnostics package", s5d: "3–5 days: labs, imaging, consults. Then final board decision.",
      s6t: "Treatment & follow-up", s6d: "Treatment pathway with discharge summary and online follow-ups after you return home."
    },
    doctors: {
      eyebrow: "Experts", title: "Physician-led, multidisciplinary reviews",
      sub: "Replace placeholders with real NNMC specialists, photos, publications, and accreditations.",
      profile: "Profile", pubs: "Publications",
      ctaTitle: "Want a tumor board review?", ctaDesc: "Submit your case and we’ll route it to the right specialists."
    },
    apply: {
      eyebrow: "Start", title: "Submit your medical case",
      sub: "Frontend demo: wire the form to your backend (API + file storage + case workflow).",
      fullName: "Full name", email: "Email", country: "Country", prefLang: "Preferred language",
      diagnosis: "Diagnosis / symptoms",
      diagnosisPh: "Tell us the diagnosis, stage (if known), current treatment, and urgency.",
      desired: "Desired service", phone: "Phone (optional)",
      uploadTitle: "Upload medical files",
      uploadDesc: "Connect to your backend: signed URLs → S3/MinIO + antivirus + audit log.",
      chooseFiles: "Choose files", addDicom: "Add DICOM link",
      consent: "By submitting, you agree to processing your medical data for care coordination.",
      submitting: "Submitting…",
      submitted: "Case submitted successfully",
      next: "Next: coordinator will reply within 24–48 hours. In production, show the case ID, portal login, and next actions.",
      submitAnother: "Submit another",
      nextTitle: "What happens next",
      n1: "Coordinator validates records", n2: "Specialist review + plan", n3: "Estimate range + timeline", n4: "Travel & scheduling support",
      intlTitle: "International support", hotline: "24/7 hotline (optional)", travelDesk: "Travel desk coordination"
    },
    footer: {
      desc: "Evidence-first care, predictable process, and international patient support. This demo is a frontend concept for the medical tourism portal.",
      astana: "Astana, Kazakhstan"
    }
  }},
  ru: { translation: {
    brand: { title: "NNMC International", subtitle: "Медицинский туризм · Онкология" },
    nav: { home: "Главная", programs: "Программы", how: "Как это работает", doctors: "Врачи", apply: "Заявка" },
    common: {
      startCase: "Начать кейс", submitCase: "Отправить заявку", learn: "Подробнее",
      trustFactors: "Факторы доверия", responseTime: "Ответ врача за 24–48ч",
      privacy: "Политика · Условия · Мед. дисклеймер", contact: "Контакты",
      quickActions: "Быстрые действия", howItWorks: "Как это работает"
    },
    hero: {
      pill: "Ответ врача за 24–48ч",
      title1: "Онкологическая помощь для иностранцев в Казахстане —",
      title2: "быстро, организованно, предсказуемо.",
      desc: "Отправьте документы, получите план и смету от врача, затем приезжайте на диагностику и лечение с сопровождением International Patient Center.",
      btn1: "Начать кейс", btn2: "Посмотреть процесс",
      mini1: "Защита данных", mini2: "RU / EN", mini3: "Приоритетная запись",
      stat1t: "3–5 дней", stat1s: "Пакеты диагностики",
      stat2t: "Консилиум", stat2s: "Командное решение",
      stat3t: "Прозрачно", stat3s: "Диапазоны сметы",
      stat4t: "Сервис", stat4s: "Трансфер и переводчик",
      soTitle: "Второе мнение (онлайн)", soDesc: "Загрузите документы — получите заключение врача и следующие шаги.",
      soBtn1: "Загрузить кейс", soBtn2: "Программы"
    },
    home: {
      whyEyebrow: "Почему АО ННМЦ",
      whyTitle: "Современный сервис для иностранных пациентов",
      whySub: "Под предсказуемые сроки, скоординированную помощь и безопасную работу с меддокументами.",
      journeyTitle: "Типовой путь пациента",
      readyTitle: "Готовы начать?",
      readyDesc: "Создайте кейс за 5 минут — ответит International Patient Center.",
      supportTitle: "Сопровождение",
      supportDesc: "Координатор · переводчик · тревел-деск · финансы."
    },
    journey: {
      s1t: "Загрузка кейса", s1d: "Документы, снимки, гистология, анализы.",
      s2t: "Ревью врачом", s2d: "Триаж + план + смета за 24–48ч.",
      s3t: "Приезд и диагностика", s3d: "Пакет 3–5 дней с координатором и переводчиком.",
      s4t: "Лечение", s4d: "Операция / химия / лучевая + follow-up."
    },
    features: {
      t1: "Быстрая координация", d1: "International Patient Center отвечает за 24–48 часов и собирает план + сроки.",
      t2: "Врачебное решение", d2: "Триаж, план диагностики и сценарии лечения готовят профильные специалисты.",
      t3: "Безопасные данные", d3: "Ролевой доступ, аудит-лог и шифрование для загружаемых документов.",
      t4: "Приоритетная запись", d4: "Зарезервированные слоты под пакеты диагностики и маршруты лечения.",
      t5: "Единая точка контакта", d5: "Координатор + переводчик + финансы работают в одном процессе.",
      t6: "Подготовка поездки", d6: "Помощь с приглашением, встречей в аэропорту, отелем и партнёрами по восстановлению."
    },
    trust: { sub: "Сценарий под пациентов из США, Европы и Китая", c1: "Консилиум", c2: "Прозрачная смета", c3: "Переводчики", c4: "Сопровождение end-to-end" },
    faq: {
      eyebrow: "FAQ", title: "Частые вопросы", sub: "Предсказуемый процесс для США/Европы/Китая.",
      q1: "Как быстро вы отвечаете?", a1: "Обычно International Patient Center отвечает в течение 24–48 часов после отправки кейса.",
      q2: "Можно только второе мнение онлайн?", a2: "Да. Можно запросить второе мнение врача с рекомендациями по диагностике и лечению.",
      q3: "Как вы храните документы?", a3: "Файлы загружаются в защищённый кабинет. Доступ ролевой, действия фиксируются (аудит-лог).",
      q4: "Помогаете с поездкой и переводчиком?", a4: "Да. Координатор организует переводчика, трансфер, отель и партнёров для восстановления."
    },
    programs: {
      eyebrow: "Программы", title: "Выберите подходящий маршрут",
      sub: "Начните с онлайн-ревью, затем приезжайте на диагностику или лечение с координацией записи.",
      p1: "Второе мнение онлайн", p1b: "Дистанционно",
      p2: "Быстрая диагностика", p2b: "3–5 дней",
      p3: "Маршрут лечения", p3b: "Очное",
      p4: "Восстановление", p4b: "Опционально",
      startWithThis: "Выбрать",
      notSureTitle: "Не знаете, что выбрать?",
      notSureDesc: "Отправьте кейс — мы сделаем триаж и предложим оптимальный маршрут."
    },
    how: {
      eyebrow: "Процесс", title: "Предсказуемый путь пациента",
      sub: "Для иностранцев: быстрый ответ, защищённые документы и сопровождение end-to-end.",
      startIn5: "Старт за 5 минут", startIn5sub: "Загрузите кейс — мы подскажем следующие шаги.", step: "Шаг",
      s1t: "Отправьте кейс", s1d: "Диагноз/симптомы + загрузка документов (PDF/снимки).",
      s2t: "Медицинский триаж", s2d: "Координатор проверяет полноту и направляет кейс к нужной команде.",
      s3t: "План + смета", s3d: "Вы получаете план (диагностика/лечение), сроки и прозрачный диапазон стоимости.",
      s4t: "Депозит и поездка", s4d: "Резервируем слоты. Тревел-деск помогает с приглашением, встречей, отелем, переводчиком.",
      s5t: "Пакет диагностики", s5d: "3–5 дней: анализы, визуализация, консультации. Далее финальное решение консилиума.",
      s6t: "Лечение и follow-up", s6d: "Маршрут лечения, выписка и онлайн-наблюдение после возвращения домой."
    },
    doctors: {
      eyebrow: "Эксперты", title: "Врачебное решение и консилиум",
      sub: "ТУТ В БУДУЩЕМ БУДЕТ ВСЯ ИНФОРМАЦИЯ ПРО ВРАЧЕЙ АО ННМЦ",
      profile: "Профиль", pubs: "Публикации",
      ctaTitle: "Нужен консилиум?", ctaDesc: "Отправьте кейс — мы направим его профильным специалистам."
    },
    apply: {
      eyebrow: "Заявка", title: "Отправьте медицинский кейс",
      sub: "В БУДУЩЕМ ТУТ СМОГУТ ОТЬПРАВИТЬ КЕЙСЫ ЗАЯВКИ",
      fullName: "ФИО", email: "Email", country: "Страна", prefLang: "Язык",
      diagnosis: "Диагноз / симптомы",
      diagnosisPh: "Опишите диагноз, стадию (если известно), текущее лечение и срочность.",
      desired: "Нужная услуга", phone: "Телефон (необязательно)",
      uploadTitle: "Загрузка документов",
      uploadDesc: "Подключите к бэку: signed URLs → S3/MinIO + антивирус + аудит.",
      chooseFiles: "Выбрать файлы", addDicom: "Добавить DICOM-ссылку",
      consent: "Отправляя заявку, вы соглашаетесь на обработку медданных для координации помощи.",
      submitting: "Отправляем…",
      submitted: "Кейс успешно отправлен",
      next: "Далее координатор ответит в течение 24–48 часов. В проде покажите ID кейса, вход в кабинет и следующие шаги.",
      submitAnother: "Отправить ещё",
      nextTitle: "Что дальше",
      n1: "Координатор проверит документы", n2: "Врачебное ревью + план", n3: "Смета-диапазон + сроки", n4: "Поддержка поездки и записи",
      intlTitle: "Сопровождение", hotline: "Горячая линия 24/7 (опц.)", travelDesk: "Координация тревел-деска"
    },
    footer: {
      desc: "Доказательная медицина, предсказуемый процесс и сопровождение иностранных пациентов. Это концепт фронта для портала медтуризма.",
      astana: "Астана, Казахстан"
    }
  }}
} as const;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "ru",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
}

function setLang(lng: "en" | "ru") {
  i18n.changeLanguage(lng);
  try { localStorage.setItem("nnmc_lang", lng); } catch {}
}
function loadLang() {
  try {
    const saved = localStorage.getItem("nnmc_lang");
    if (saved === "en" || saved === "ru") i18n.changeLanguage(saved);
  } catch {}
}
loadLang();

const ROUTES = [
  { to: "/", key: "home" as const },
  { to: "/programs", key: "programs" as const },
  { to: "/how-it-works", key: "how" as const },
  { to: "/doctors", key: "doctors" as const },
  { to: "/apply", key: "apply" as const },
];

const pageVariants = {
  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } },
};

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BackgroundGlow />
      <Header />
      <main className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">{children}</main>
      <Footer />
    </div>
  );
}

function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-500/15 via-cyan-500/10 to-indigo-500/10 blur-3xl" />
      <div className="absolute -bottom-24 right-[-80px] h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-rose-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
    </div>
  );
}

function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lang = (i18n.language === "ru" ? "ru" : "en") as "ru" | "en";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-tr from-emerald-500/90 to-cyan-500/90 shadow-sm">
            <HeartPulse className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">{t("brand.title")}</div>
            <div className="text-xs text-muted-foreground">{t("brand.subtitle")}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {ROUTES.map((r) => {
            const active = location.pathname === r.to;
            return (
              <Link
                key={r.to}
                to={r.to}
                className={"relative rounded-2xl px-3 py-2 text-sm font-medium transition " + (active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-2xl bg-muted"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.6 }}
                  />
                )}
                {t(`nav.${r.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <div className="flex items-center rounded-2xl border border-border bg-background/60 p-1">
            <button onClick={() => setLang("en")} className={"rounded-2xl px-3 py-1.5 text-sm font-medium transition " + (lang === "en" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground")}>EN</button>
            <button onClick={() => setLang("ru")} className={"rounded-2xl px-3 py-1.5 text-sm font-medium transition " + (lang === "ru" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground")}>RU</button>
          </div>

          <Badge variant="secondary" className="rounded-2xl">
            <Globe className="mr-1 h-3.5 w-3.5" /> {lang.toUpperCase()}
          </Badge>

          <Link to="/apply">
            <Button className="rounded-2xl">
              {t("common.startCase")} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <button className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-background/60 md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Open menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-border bg-background/80 backdrop-blur-xl md:hidden">
            <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
              <div className="grid gap-2">
                <div className="flex items-center justify-between rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground"><Globe className="h-4 w-4" /> {t("common.responseTime")}</span>
                  <div className="flex items-center gap-1 rounded-2xl border border-border bg-background/60 p-1">
                    <button onClick={() => setLang("en")} className={"rounded-2xl px-3 py-1 text-xs font-medium transition " + (lang === "en" ? "bg-muted" : "text-muted-foreground")}>EN</button>
                    <button onClick={() => setLang("ru")} className={"rounded-2xl px-3 py-1 text-xs font-medium transition " + (lang === "ru" ? "bg-muted" : "text-muted-foreground")}>RU</button>
                  </div>
                </div>

                {ROUTES.map((r) => (
                  <Link key={r.to} to={r.to} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm">
                    <span>{t(`nav.${r.key}`)}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                ))}

                <Link to="/apply" onClick={() => setOpen(false)}>
                  <Button className="w-full rounded-2xl">
                    {t("common.startCase")} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-tr from-emerald-500/90 to-cyan-500/90 shadow-sm">
                <HeartPulse className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold">{t("brand.title")}</div>
                <div className="text-xs text-muted-foreground">Medical Travel Platform</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{t("footer.desc")}</p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">{t("common.contact")}</div>
            <div className="grid gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +7 (___) ___-__-__</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> international@nnmc.kz</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {t("footer.astana")}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">{t("common.quickActions")}</div>
            <div className="grid gap-2">
              <Link to="/apply"><Button variant="secondary" className="w-full rounded-2xl justify-between">{t("common.startCase")} <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link to="/how-it-works"><Button variant="outline" className="w-full rounded-2xl justify-between">{t("common.howItWorks")} <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          </div>
        </div>

        <Separator className="my-8" />
        <div className="flex flex-col gap-2 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {t("brand.title")} (Concept)</span>
          <span>{t("common.privacy")}</span>
        </div>
      </div>
    </footer>
  );
}

function RouteTransition({ children }: { children: React.ReactNode }) {
  return <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">{children}</motion.div>;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function MedicalTourismApp() {
  return (
    <BrowserRouter>
      <AppShell>
        <AnimatedRoutes />
      </AppShell>
    </BrowserRouter>
  );
}

function Hero() {
  const { t } = useTranslation();
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-border bg-background/60 p-6 shadow-sm backdrop-blur-xl sm:p-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.18),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(6,182,212,0.14),transparent_50%),radial-gradient(circle_at_40%_90%,rgba(99,102,241,0.12),transparent_55%)]" />
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <Badge className="rounded-2xl" variant="secondary"><Sparkles className="mr-1 h-3.5 w-3.5" /> {t("hero.pill")}</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            {t("hero.title1")}
            <span className="block bg-gradient-to-r from-emerald-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">{t("hero.title2")}</span>
          </h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">{t("hero.desc")}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/apply"><Button className="rounded-2xl">{t("hero.btn1")} <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            <Link to="/how-it-works"><Button variant="outline" className="rounded-2xl">{t("hero.btn2")} <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <MiniPill icon={<Shield className="h-4 w-4" />} label={t("hero.mini1")} />
            <MiniPill icon={<Languages className="h-4 w-4" />} label={t("hero.mini2")} />
            <MiniPill icon={<Timer className="h-4 w-4" />} label={t("hero.mini3")} />
          </div>
        </div>

        <div className="w-full max-w-lg">
          <div className="grid gap-3 sm:grid-cols-2">
            <StatCard title={t("hero.stat1t")} subtitle={t("hero.stat1s")} icon={<Activity className="h-5 w-5" />} />
            <StatCard title={t("hero.stat2t")} subtitle={t("hero.stat2s")} icon={<Stethoscope className="h-5 w-5" />} />
            <StatCard title={t("hero.stat3t")} subtitle={t("hero.stat3s")} icon={<CreditCard className="h-5 w-5" />} />
            <StatCard title={t("hero.stat4t")} subtitle={t("hero.stat4s")} icon={<Globe className="h-5 w-5" />} />
          </div>
          <div className="mt-3 rounded-[26px] border border-border bg-muted/40 p-4">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-background">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{t("hero.soTitle")}</div>
                <div className="text-sm text-muted-foreground">{t("hero.soDesc")}</div>
                <div className="mt-3 flex gap-2">
                  <Link to="/apply"><Button size="sm" className="rounded-2xl">{t("hero.soBtn1")}</Button></Link>
                  <Link to="/programs"><Button size="sm" variant="outline" className="rounded-2xl">{t("hero.soBtn2")}</Button></Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function MiniPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background/60 px-3 py-2 text-sm">
      <span className="text-muted-foreground">{icon}</span>
      <span>{label}</span>
    </span>
  );
}

function StatCard({ title, subtitle, icon }: { title: string; subtitle: string; icon: React.ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="group rounded-[24px] border border-border bg-background/60 p-4 shadow-sm transition hover:bg-background/80">
      <div className="flex items-center justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-muted/50">
          <span className="text-muted-foreground">{icon}</span>
        </div>
        <motion.div initial={{ opacity: 0, x: -6 }} whileHover={{ opacity: 1, x: 0 }} className="hidden text-xs text-muted-foreground sm:block">
          {t("common.learn")}
        </motion.div>
      </div>
      <div className="mt-3 text-lg font-semibold tracking-tight">{title}</div>
      <div className="text-sm text-muted-foreground">{subtitle}</div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      {eyebrow && <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{eyebrow}</div>}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-muted-foreground sm:text-base">{subtitle}</p>}
    </div>
  );
}

function FeatureGrid() {
  const { t } = useTranslation();
  const items = [
    { icon: <Timer className="h-5 w-5" />, title: t("features.t1"), desc: t("features.d1") },
    { icon: <Stethoscope className="h-5 w-5" />, title: t("features.t2"), desc: t("features.d2") },
    { icon: <Shield className="h-5 w-5" />, title: t("features.t3"), desc: t("features.d3") },
    { icon: <Calendar className="h-5 w-5" />, title: t("features.t4"), desc: t("features.d4") },
    { icon: <MessageSquare className="h-5 w-5" />, title: t("features.t5"), desc: t("features.d5") },
    { icon: <Globe className="h-5 w-5" />, title: t("features.t6"), desc: t("features.d6") },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <Card key={it.title} className="rounded-[28px] bg-background/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-muted/50 text-muted-foreground">{it.icon}</div>
              <CardTitle className="text-base">{it.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-0 text-sm text-muted-foreground">{it.desc}</CardContent>
        </Card>
      ))}
    </div>
  );
}

function TrustStrip() {
  const { t } = useTranslation();
  const chips = [
    { label: t("trust.c1"), icon: <Check className="h-4 w-4" /> },
    { label: t("trust.c2"), icon: <Check className="h-4 w-4" /> },
    { label: t("trust.c3"), icon: <Check className="h-4 w-4" /> },
    { label: t("trust.c4"), icon: <Check className="h-4 w-4" /> },
  ];
  return (
    <div className="mt-8 rounded-[28px] border border-border bg-background/60 p-5 backdrop-blur-xl sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className="rounded-2xl">{t("common.trustFactors")}</Badge>
        <span className="text-sm text-muted-foreground">{t("trust.sub")}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {chips.map((c) => (
          <span key={c.label} className="inline-flex items-center gap-2 rounded-2xl border border-border bg-muted/30 px-3 py-2 text-sm">
            <span className="text-emerald-600 dark:text-emerald-400">{c.icon}</span>
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Home() {
  const { t } = useTranslation();
  return (
    <RouteTransition>
      <div className="space-y-10">
        <Hero />

        <section>
          <SectionTitle eyebrow={t("home.whyEyebrow")} title={t("home.whyTitle")} subtitle={t("home.whySub")} />
          <FeatureGrid />
          <TrustStrip />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
            <CardHeader><CardTitle className="text-base">{t("home.journeyTitle")}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <JourneyStep n="01" title={t("journey.s1t")} desc={t("journey.s1d")} icon={<Upload className="h-4 w-4" />} />
              <JourneyStep n="02" title={t("journey.s2t")} desc={t("journey.s2d")} icon={<Stethoscope className="h-4 w-4" />} />
              <JourneyStep n="03" title={t("journey.s3t")} desc={t("journey.s3d")} icon={<Globe className="h-4 w-4" />} />
              <JourneyStep n="04" title={t("journey.s4t")} desc={t("journey.s4d")} icon={<HeartPulse className="h-4 w-4" />} />
            </CardContent>
          </Card>

          <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
            <CardHeader><CardTitle className="text-base">{t("home.readyTitle")}</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{t("home.readyDesc")}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link to="/apply"><Button className="rounded-2xl">{t("common.startCase")}</Button></Link>
                <Link to="/programs"><Button variant="outline" className="rounded-2xl">{t("nav.programs")}</Button></Link>
              </div>
              <div className="mt-6 rounded-[24px] border border-border bg-muted/30 p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-background">
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">{t("home.supportTitle")}</div>
                    <div className="text-muted-foreground">{t("home.supportDesc")}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <FAQ />
      </div>
    </RouteTransition>
  );
}

function JourneyStep({ n, title, desc, icon }: { n: string; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-[22px] border border-border bg-background/50 p-4">
      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-muted/40 text-muted-foreground">{icon}</div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="rounded-2xl">{n}</Badge>
          <div className="text-sm font-semibold">{title}</div>
        </div>
        <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
      </div>
    </div>
  );
}

function FAQ() {
  const { t } = useTranslation();
  return (
    <section>
      <SectionTitle eyebrow={t("faq.eyebrow")} title={t("faq.title")} subtitle={t("faq.sub")} />
      <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
        <CardContent className="pt-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>{t("faq.q1")}</AccordionTrigger>
              <AccordionContent>{t("faq.a1")}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>{t("faq.q2")}</AccordionTrigger>
              <AccordionContent>{t("faq.a2")}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>{t("faq.q3")}</AccordionTrigger>
              <AccordionContent>{t("faq.a3")}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>{t("faq.q4")}</AccordionTrigger>
              <AccordionContent>{t("faq.a4")}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}

function Programs() {
  const { t } = useTranslation();
  const isRu = i18n.language === "ru";
  const programs = [
    { title: t("programs.p1"), badge: t("programs.p1b"), icon: <FileText className="h-5 w-5" />, bullets: [isRu ? "Загрузка документов и снимков" : "Upload records and scans", isRu ? "Заключение врача + следующий шаг" : "Physician-led summary + next steps", isRu ? "Срок 24–72ч" : "Turnaround target 24–72h"] },
    { title: t("programs.p2"), badge: t("programs.p2b"), icon: <Activity className="h-5 w-5" />, bullets: [isRu ? "Анализы + визуализация" : "Labs + imaging", isRu ? "Консультации" : "Specialist consults", isRu ? "Чёткий план и смета" : "Clear plan & estimate"] },
    { title: t("programs.p3"), badge: t("programs.p3b"), icon: <Stethoscope className="h-5 w-5" />, bullets: [isRu ? "Операция / химия / лучевая" : "Surgery / chemo / radiation", isRu ? "Консилиум" : "Tumor board", isRu ? "Сопровождение" : "International support"] },
    { title: t("programs.p4"), badge: t("programs.p4b"), icon: <Globe className="h-5 w-5" />, bullets: [isRu ? "Партнёры по реабилитации" : "Rehab partners", isRu ? "Комфортная логистика" : "Comfort logistics", isRu ? "Медицински допустимые маршруты" : "Safe, medically suitable itinerary"] },
  ];

  return (
    <RouteTransition>
      <div className="space-y-10">
        <SectionTitle eyebrow={t("programs.eyebrow")} title={t("programs.title")} subtitle={t("programs.sub")} />
        <div className="grid gap-3 sm:grid-cols-2">
          {programs.map((p) => (
            <Card key={p.title} className="rounded-[28px] bg-background/60 backdrop-blur-xl">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-muted/50 text-muted-foreground">{p.icon}</div>
                    <div>
                      <CardTitle className="text-base">{p.title}</CardTitle>
                      <Badge variant="secondary" className="mt-2 rounded-2xl">{p.badge}</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-0.5 text-emerald-600 dark:text-emerald-400"><Check className="h-4 w-4" /></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link to="/apply"><Button className="rounded-2xl">{t("programs.startWithThis")}</Button></Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold">{t("programs.notSureTitle")}</div>
                <div className="text-sm text-muted-foreground">{t("programs.notSureDesc")}</div>
              </div>
              <Link to="/apply"><Button className="rounded-2xl">{t("common.submitCase")} <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </RouteTransition>
  );
}

function HowItWorks() {
  const { t } = useTranslation();
  const steps = [
    { title: t("how.s1t"), desc: t("how.s1d"), icon: <Upload className="h-5 w-5" /> },
    { title: t("how.s2t"), desc: t("how.s2d"), icon: <Shield className="h-5 w-5" /> },
    { title: t("how.s3t"), desc: t("how.s3d"), icon: <FileText className="h-5 w-5" /> },
    { title: t("how.s4t"), desc: t("how.s4d"), icon: <Globe className="h-5 w-5" /> },
    { title: t("how.s5t"), desc: t("how.s5d"), icon: <Activity className="h-5 w-5" /> },
    { title: t("how.s6t"), desc: t("how.s6d"), icon: <HeartPulse className="h-5 w-5" /> },
  ];

  return (
    <RouteTransition>
      <div className="space-y-10">
        <SectionTitle eyebrow={t("how.eyebrow")} title={t("how.title")} subtitle={t("how.sub")} />
        <div className="grid gap-3 lg:grid-cols-3">
          {steps.map((s, idx) => (
            <Card key={s.title} className="rounded-[28px] bg-background/60 backdrop-blur-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="rounded-2xl">{t("how.step")} {String(idx + 1).padStart(2, "0")}</Badge>
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-muted/50 text-muted-foreground">{s.icon}</div>
                </div>
                <CardTitle className="text-base">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{s.desc}</CardContent>
            </Card>
          ))}
        </div>

        <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold">{t("how.startIn5")}</div>
                <div className="text-sm text-muted-foreground">{t("how.startIn5sub")}</div>
              </div>
              <Link to="/apply"><Button className="rounded-2xl">{t("common.startCase")} <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </RouteTransition>
  );
}

function Doctors() {
  const { t } = useTranslation();
  const docs = useMemo(() => [
    { name: "Prof. A. S.", role: "Oncology", meta: "Tumor Board · Complex cases" },
    { name: "Dr. M. K.", role: "Radiology", meta: "CT/MRI/PET review" },
    { name: "Dr. S. T.", role: "Surgery", meta: "Oncosurgery" },
    { name: "Dr. E. N.", role: "Chemotherapy", meta: "Protocols · Supportive care" },
    { name: "Dr. R. Z.", role: "Pathology", meta: "Biopsy / histology" },
    { name: "Dr. K. D.", role: "International Center", meta: "Coordinator-led care" },
  ], []);

  return (
    <RouteTransition>
      <div className="space-y-10">
        <SectionTitle eyebrow={t("doctors.eyebrow")} title={t("doctors.title")} subtitle={t("doctors.sub")} />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((d) => (
            <Card key={d.name} className="rounded-[28px] bg-background/60 backdrop-blur-xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20" />
                  <div>
                    <CardTitle className="text-base">{d.name}</CardTitle>
                    <div className="text-sm text-muted-foreground">{d.role}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">{d.meta}</div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="secondary" className="rounded-2xl">{t("doctors.profile")}</Button>
                  <Button size="sm" variant="outline" className="rounded-2xl">{t("doctors.pubs")}</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold">{t("doctors.ctaTitle")}</div>
                <div className="text-sm text-muted-foreground">{t("doctors.ctaDesc")}</div>
              </div>
              <Link to="/apply"><Button className="rounded-2xl">{t("common.submitCase")} <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </RouteTransition>
  );
}

function Apply() {
  const { t } = useTranslation();
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    setDone(true);
  };

  return (
    <RouteTransition>
      <div className="space-y-10">
        <SectionTitle eyebrow={t("apply.eyebrow")} title={t("apply.title")} subtitle={t("apply.sub")} />

        <div className="grid gap-4 lg:grid-cols-5">
          <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl lg:col-span-3">
            <CardContent className="pt-6">
              {!done ? (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("apply.fullName")}</label>
                      <Input className="rounded-2xl" placeholder={i18n.language === "ru" ? "Иван Иванов" : "John Doe"} required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("apply.email")}</label>
                      <Input className="rounded-2xl" placeholder="john@email.com" type="email" required />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("apply.country")}</label>
                      <Select defaultValue="usa">
                        <SelectTrigger className="rounded-2xl">
                          <SelectValue placeholder={i18n.language === "ru" ? "Выберите" : "Select"} />
                          <SelectContent>
                            <SelectItem value="usa">United States</SelectItem>
                            <SelectItem value="eu">Europe</SelectItem>
                            <SelectItem value="china">China</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </SelectTrigger>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("apply.prefLang")}</label>
                      <Select defaultValue={i18n.language === "ru" ? "ru" : "en"}>
                        <SelectTrigger className="rounded-2xl">
                          <SelectValue placeholder={i18n.language === "ru" ? "Выберите" : "Select"} />
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="ru">Русский</SelectItem>
                            <SelectItem value="zh">中文</SelectItem>
                          </SelectContent>
                        </SelectTrigger>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("apply.diagnosis")}</label>
                    <Textarea className="min-h-[110px] rounded-2xl" placeholder={t("apply.diagnosisPh")} required />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("apply.desired")}</label>
                      <Select defaultValue="second">
                        <SelectTrigger className="rounded-2xl">
                          <SelectValue placeholder={i18n.language === "ru" ? "Выберите" : "Select"} />
                          <SelectContent>
                            <SelectItem value="second">{i18n.language === "ru" ? "Второе мнение онлайн" : "Online second opinion"}</SelectItem>
                            <SelectItem value="diag">{i18n.language === "ru" ? "Пакет диагностики" : "Diagnostics package"}</SelectItem>
                            <SelectItem value="treat">{i18n.language === "ru" ? "Маршрут лечения" : "Treatment pathway"}</SelectItem>
                          </SelectContent>
                        </SelectTrigger>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("apply.phone")}</label>
                      <Input className="rounded-2xl" placeholder={i18n.language === "ru" ? "+7 777 000 0000" : "+1 555 000 0000"} />
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-border bg-muted/30 p-4">
                    <div className="flex items-start gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-background">
                        <Upload className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold">{t("apply.uploadTitle")}</div>
                        <div className="text-sm text-muted-foreground">{t("apply.uploadDesc")}</div>
                        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                          <Button type="button" variant="secondary" className="rounded-2xl">{t("apply.chooseFiles")}</Button>
                          <Button type="button" variant="outline" className="rounded-2xl">{t("apply.addDicom")}</Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-muted-foreground">{t("apply.consent")}</div>
                    <Button disabled={sending} type="submit" className="rounded-2xl">
                      {sending ? t("apply.submitting") : t("common.submitCase")}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background/60 px-3 py-2 text-sm">
                    <span className="text-emerald-600 dark:text-emerald-400"><Check className="h-4 w-4" /></span>
                    {t("apply.submitted")}
                  </div>
                  <p className="text-sm text-muted-foreground">{t("apply.next")}</p>
                  <div className="flex gap-2">
                    <Button onClick={() => setDone(false)} variant="secondary" className="rounded-2xl">{t("apply.submitAnother")}</Button>
                    <Link to="/how-it-works"><Button className="rounded-2xl">{t("common.howItWorks")}</Button></Link>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-3 lg:col-span-2">
            <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
              <CardHeader><CardTitle className="text-base">{t("apply.nextTitle")}</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {t("apply.n1")}</div>
                <div className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {t("apply.n2")}</div>
                <div className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {t("apply.n3")}</div>
                <div className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {t("apply.n4")}</div>
              </CardContent>
            </Card>

            <Card className="rounded-[28px] bg-background/60 backdrop-blur-xl">
              <CardHeader><CardTitle className="text-base">{t("apply.intlTitle")}</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Languages className="h-4 w-4" /> English / Русский</div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {t("apply.hotline")}</div>
                <div className="flex items-center gap-2"><Globe className="h-4 w-4" /> {t("apply.travelDesk")}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RouteTransition>
  );
}
