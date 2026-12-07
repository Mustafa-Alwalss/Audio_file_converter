import useTranslation from "../../hooks/useTranslation";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="w-full py-gutter-lg px-gutter-md text-center">
      <a
        href="https://github.com/Mustafa-Alwalss"
        target="_blank"
        rel="noreferrer"
        className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary underline underline-offset-4 transition-colors duration-150 ease-state-change"
      >
        {t("footer.github")}
      </a>
    </footer>
  );
}
