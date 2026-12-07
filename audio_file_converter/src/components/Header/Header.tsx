import useTranslation from "../../hooks/useTranslation";
import { LANGUAGES } from "../../i18n";

const LABELS: Record<string, string> = { en: "EN", ar: "ع" };

export default function Header() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const activeIndex = Math.max(
    0,
    LANGUAGES.indexOf(i18n.language as "en" | "ar")
  );

  return (
    // THE HEADER IS FORCED TO dir="ltr" SO THE WORDMARK STAYS ON THE LEFT AND THE
    // LANGUAGE SWITCH ON THE RIGHT IN BOTH LANGUAGES. THE WORDMARK USES dir="rtl"
    // FOR ARABIC.
    <header
      dir="ltr"
      className="w-full max-w-5xl mx-auto px-gutter-lg py-gutter-lg flex items-center justify-between"
    >
      <a
        href="#"
        dir={isAr ? "rtl" : "ltr"}
        className={`inline-flex items-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm ${
          isAr ? "gap-gutter-xs" : ""
        }`}
      >
        <span
          className={`font-wordmark text-dark-primary ${
            isAr ? "text-arabic-wordmark" : "text-wordmark-lg"
          }`}
        >
          {t("wordmark.lead")}
        </span>
        <span
          className={`font-wordmark tracking-wide text-dark-on-surface ${
            isAr ? "text-arabic-wordmark" : "text-headline-sm"
          }`}
        >
          {t("wordmark.rest")}
        </span>
      </a>

      <div
        role="group"
        aria-label={t("lang.label")}
        className="relative inline-flex p-1 rounded-full bg-dark-surface-container border border-dark-outline-variant shrink-0"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 w-10 rounded-full bg-accent transition-transform duration-300 ease-state-change ${
            activeIndex === 0 ? "translate-x-0" : "translate-x-full"
          }`}
        />
        {LANGUAGES.map((lng) => (
          <button
            key={lng}
            type="button"
            lang={lng}
            aria-pressed={i18n.language === lng}
            onClick={() => i18n.changeLanguage(lng)}
            className={`relative z-10 w-10 py-1 rounded-full text-label-sm transition-colors duration-300 ease-state-change ${
              lng === "ar" ? "font-arabic" : "font-label"
            } ${
              i18n.language === lng
                ? "text-dark-on-primary-container"
                : "text-dark-on-surface-variant hover:text-dark-on-surface"
            }`}
          >
            {LABELS[lng]}
          </button>
        ))}
      </div>
    </header>
  );
}
