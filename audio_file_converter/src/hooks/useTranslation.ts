import { useEffect, useState } from "react";
import i18n from "../i18n";

// MINIMAL BINDING TO THE INSTALLED `i18next` CORE (react-i18next IS NOT NEEDED FOR ONE LANGUAGE SWITCH).
export default function useTranslation() {
  const [, forceRender] = useState(0);

  useEffect(() => {
    const rerender = () => forceRender((n) => n + 1);
    i18n.on("languageChanged", rerender);
    return () => {
      i18n.off("languageChanged", rerender);
    };
  }, []);

  return { t: i18n.t.bind(i18n), i18n };
}
