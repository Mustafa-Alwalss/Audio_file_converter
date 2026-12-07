import React, { useEffect, useRef, useState } from "react";
import formHandler from "../../handlers/formHandler";
import handleFileChange from "../../handlers/handleFileChange";
import useTranslation from "../../hooks/useTranslation";
import PopupModal from "../PopupModal/PopupModal";
import ChechBoxes from "./ChechBoxes";

type Status = "idle" | "converting" | "success";

export default function FormCom() {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | undefined>(undefined);
  const [errorCode, setErrorCode] = useState<number>(0);
  const [userChoose, setUserChoose] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<Status>("idle");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // A NEW FILE RESETS THE CHOSEN FORMAT AND ANY PREVIOUS FEEDBACK.
  useEffect(() => {
    setUserChoose(undefined);
    setStatus("idle");
  }, [file]);

  const openPicker = () => inputRef.current?.click();

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFileChange(event.target.files?.[0], setFile, setErrorCode);
    event.target.value = "";
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setDragging(false);
    handleFileChange(event.dataTransfer.files?.[0], setFile, setErrorCode);
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    if (!file || !userChoose) return;
    setStatus("converting");
    const result = await formHandler(event, file, userChoose);
    if (result === "ok") setStatus("success");
    else {
      setStatus("idle");
      setErrorCode(result === "server" ? 5 : 4); // 5 = SERVER CONNECTION, 4 = CONVERSION
    }
  };

  const locked = status === "converting";
  const sizeText = file ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : "";
  const formatText = file
    ? file.name.slice(file.name.lastIndexOf(".") + 1).toUpperCase()
    : "";

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        name="THE_FILE"
        id="THE_FILE"
        accept="audio/ogg, audio/aac, .aac, audio/mpeg, audio/wav, audio/x-wav"
        className="hidden"
        onChange={onInputChange}
      />

      <article className="w-full max-w-xl bg-dark-surface-container border border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
        <header className="text-center">
          <h1
            className={`font-headline text-headline-sm tracking-wide uppercase ${
              file ? "text-success" : "text-dark-error"
            }`}
          >
            {file ? t("status.chooseFormat") : t("status.chooseFile")}
          </h1>
        </header>

        <form onSubmit={onSubmit} className="flex flex-col gap-gutter-lg">
          {status === "success" && (
            <div
              role="status"
              className="w-full rounded-md border border-success bg-success-container px-gutter-md py-gutter-sm flex items-center gap-gutter-sm text-on-success-container"
            >
              <span
                className="material-symbols-outlined text-success text-headline-sm shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <p className="font-body text-body-md">{t("success.message")}</p>
            </div>
          )}

          {!file ? (
            <div className="flex flex-col gap-gutter-xs">
              <div
                role="button"
                tabIndex={0}
                onClick={openPicker}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openPicker();
                  }
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node))
                    setDragging(false);
                }}
                onDrop={onDrop}
                className={`w-full min-h-40 sm:min-h-48 rounded-lg border-2 border-dashed p-gutter-lg sm:p-gutter-xl flex flex-col items-center justify-center gap-gutter-sm text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-all duration-150 ease-state-change ${
                  dragging
                    ? "border-accent bg-accent-tint scale-[1.01]"
                    : "border-dark-outline-variant bg-dark-surface-container-low hover:border-accent hover:bg-accent-tint"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md hidden sm:inline ${
                    dragging ? "text-dark-primary" : "text-dark-outline"
                  }`}
                  aria-hidden="true"
                >
                  {dragging ? "cloud_upload" : "upload_file"}
                </span>
                <span
                  className="material-symbols-outlined text-headline-md text-dark-primary sm:hidden"
                  aria-hidden="true"
                >
                  touch_app
                </span>
                <p
                  className={`font-body text-body-lg text-pretty hidden sm:block ${
                    dragging ? "text-dark-primary" : "text-dark-on-surface"
                  }`}
                >
                  {t("dropzone.drag")}
                </p>
                <p className="font-body text-body-lg text-dark-on-surface sm:hidden">
                  {t("dropzone.tap")}
                </p>
                <p
                  className={`font-body text-body-sm hidden sm:block ${
                    dragging ? "text-dark-on-secondary-container" : "text-dark-outline"
                  }`}
                >
                  {dragging
                    ? `${t("dropzone.release")} • ${t("file.maxSize")}`
                    : t("dropzone.hint")}
                </p>
                <p className="font-body text-body-sm text-dark-outline sm:hidden">
                  {t("dropzone.hintShort")}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-xs">
              <div
                aria-disabled={locked}
                className={`w-full rounded-lg border px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md ${
                  locked
                    ? "border-dark-outline-variant bg-dark-surface-container-low cursor-not-allowed"
                    : "border-accent bg-accent-tint"
                }`}
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div
                    className={`w-10 h-10 rounded-md bg-dark-surface-container flex items-center justify-center shrink-0 ${
                      locked ? "text-dark-outline" : "text-dark-primary"
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-headline-sm"
                      aria-hidden="true"
                    >
                      audio_file
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`font-body text-body-lg truncate ${
                        locked
                          ? "text-dark-on-surface-variant"
                          : "text-dark-on-surface"
                      }`}
                    >
                      {file.name}
                    </p>
                    <p
                      className={`font-body text-body-sm tabular-nums ${
                        locked
                          ? "text-dark-outline"
                          : "text-dark-on-secondary-container"
                      }`}
                    >
                      {locked
                        ? t("file.locked")
                        : t("file.meta", { size: sizeText, format: formatText })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm shrink-0">
                  {locked ? (
                    <span
                      className="material-symbols-outlined text-dark-outline text-body-lg"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={openPicker}
                        className="font-label text-label-sm text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm px-1"
                      >
                        {t("file.change")}
                      </button>
                      <button
                        type="button"
                        aria-label={t("file.remove")}
                        onClick={() => setFile(undefined)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-surface-container text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          aria-hidden="true"
                        >
                          close
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
              <p className="font-body text-body-sm text-dark-outline text-center">
                {t("file.maxSize")}
              </p>
            </div>
          )}

          <ChechBoxes
            file={file}
            userChoose={userChoose}
            setUserChoose={setUserChoose}
            locked={locked}
          />

          <div className="flex flex-col gap-gutter-sm">
            <button
              type="submit"
              disabled={!userChoose || locked}
              aria-busy={locked}
              className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md font-label text-label-lg transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                locked
                  ? "bg-dark-secondary-container text-dark-on-secondary-container cursor-wait"
                  : userChoose
                    ? "bg-accent text-dark-on-primary-container hover:bg-dark-primary"
                    : "border border-dark-outline-variant bg-dark-surface-container-low text-dark-outline cursor-not-allowed"
              }`}
            >
              {locked && (
                <span
                  className="material-symbols-outlined text-body-lg animate-spin"
                  aria-hidden="true"
                >
                  progress_activity
                </span>
              )}
              <span>
                {locked ? t("button.converting") : t("button.convert")}
              </span>
            </button>
            {locked && (
              <div
                className="w-full h-1.5 rounded-full bg-dark-surface-container-low overflow-hidden"
                role="progressbar"
                aria-valuetext={t("button.converting")}
              >
                <div className="w-2/5 h-full rounded-full bg-accent animate-indeterminate" />
              </div>
            )}
          </div>
        </form>
      </article>

      <PopupModal
        setFile={setFile}
        setUserChoose={setUserChoose}
        setErrorCode={setErrorCode}
        errorCode={errorCode}
      />
    </>
  );
}
