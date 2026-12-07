import i18n from "i18next";
import { resources } from "./locales";

export const LANGUAGES = ["en", "ar"] as const;

const STORAGE_KEY = "lang";
const saved = localStorage.getItem(STORAGE_KEY);
const initial = saved === "ar" || saved === "en" ? saved : "en";

function applyDocumentLanguage(lng: string) {
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
}

i18n.init({
  lng: initial,
  fallbackLng: "en",
  resources,
  interpolation: { escapeValue: false },
});

applyDocumentLanguage(initial);
i18n.on("languageChanged", (lng) => {
  localStorage.setItem(STORAGE_KEY, lng);
  applyDocumentLanguage(lng);
});

export default i18n;
