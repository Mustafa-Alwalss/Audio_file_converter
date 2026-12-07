import type React from "react";
import resetStatesHandler from "../../handlers/resetStatesHandler";
import useTranslation from "../../hooks/useTranslation";

interface Props {
  setFile: React.Dispatch<React.SetStateAction<File | undefined>>;
  errorCode: number;
  setUserChoose: React.Dispatch<React.SetStateAction<string | undefined>>;
  setErrorCode: React.Dispatch<React.SetStateAction<number>>;
}

// INDEXED BY errorCode - 1:
// 1 UNSUPPORTED FORMAT, 2 FAKE AUDIO, 3 TOO LARGE, 4 CONVERSION FAILED, 5 SERVER PROBLEM.
const MESSAGE_KEYS = [
  "error.unsupported",
  "error.notReal",
  "error.tooLarge",
  "error.conversionFailed",
  "error.serverProblem",
];

export default function PopupModal({
  setFile,
  setUserChoose,
  setErrorCode,
  errorCode,
}: Props) {
  const { t } = useTranslation();

  if (errorCode <= 0) return null;

  // FORMATS HINT ONLY MAKES SENSE FOR VALIDATION ERRORS; CONVERSION/SERVER ERRORS ARE NOT THE USER'S INPUT.
  const isValidationError = errorCode <= 3;

  const close = () => {
    if (isValidationError) resetStatesHandler(setFile, setUserChoose, setErrorCode);
    // KEEP THE USER'S FILE AND FORMAT SO A SERVER HICCUP DOESN'T COST THEM A RE-PICK.
    else setErrorCode(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface/80">
      <div
        role="alertdialog"
        aria-modal="true"
        className="w-full max-w-md rounded-lg bg-dark-surface-container-high border border-dark-outline-variant p-gutter-xl text-dark-on-surface flex flex-col items-center text-center gap-gutter-md"
      >
        <header className="flex flex-col items-center gap-gutter-sm">
          <div className="w-12 h-12 rounded-full bg-dark-error-container flex items-center justify-center text-dark-error">
            <span
              className="material-symbols-outlined text-headline-md"
              aria-hidden="true"
            >
              error
            </span>
          </div>
          <h1 className="font-headline text-headline-md text-dark-error uppercase tracking-wide">
            {t("error.title")}
          </h1>
        </header>

        <div className="flex flex-col gap-gutter-xs">
          <p className="font-body text-body-lg text-dark-on-surface">
            {t(MESSAGE_KEYS[errorCode - 1])}
          </p>
          {isValidationError && (
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              {t("error.supported")}
            </p>
          )}
        </div>

        <footer className="w-full pt-gutter-xs">
          <button
            type="button"
            onClick={close}
            className="w-full inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-md bg-error-solid text-on-error-solid font-label text-label-lg hover:opacity-90 transition-opacity duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-error"
          >
            {t("error.close")}
          </button>
        </footer>
      </div>
    </div>
  );
}
