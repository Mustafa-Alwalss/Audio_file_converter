import useTranslation from "../../hooks/useTranslation";

const FORMATS = ["aac", "mp3", "ogg", "wav"];

interface Props {
  file: File | undefined;
  userChoose: string | undefined;
  setUserChoose: React.Dispatch<React.SetStateAction<string | undefined>>;
  locked: boolean;
}

export default function ChechBoxes({
  file,
  userChoose,
  setUserChoose,
  locked,
}: Props) {
  const { t } = useTranslation();
  const current = file
    ? file.name.slice(file.name.lastIndexOf(".") + 1).toLowerCase()
    : undefined;

  return (
    <fieldset
      disabled={!file || locked}
      className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm w-full"
    >
      <legend className="sr-only">{t("format.legend")}</legend>
      {FORMATS.map((format) => {
        const isCurrent = format === current;
        const selected = userChoose === format;
        const disabled = !file || locked || isCurrent;

        const stateClass = !file || locked
          ? "border-dark-outline-variant bg-dark-surface-container-low text-dark-outline cursor-not-allowed"
          : isCurrent
            ? "border-dark-outline-variant bg-dark-surface-container-low text-dark-outline cursor-not-allowed"
            : selected
              ? "border-accent bg-accent-tint text-dark-primary cursor-pointer"
              : "border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface hover:border-dark-primary cursor-pointer";

        return (
          <label
            key={format}
            title={isCurrent ? t("format.current") : undefined}
            className={`flex items-center justify-center px-gutter-md py-gutter-sm rounded-md border font-label text-label-md uppercase transition-colors duration-150 ease-state-change ${stateClass}`}
          >
            <input
              type="radio"
              name="format"
              value={format}
              disabled={disabled}
              checked={selected}
              onChange={() => setUserChoose(format)}
              className="sr-only"
            />
            <span>{format}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
