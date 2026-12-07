import type React from "react";
import supportedFormatsChecker from "../utils/supportedFormatsChecker";
import sizeLimitChecker from "../utils/sizeLimitChecker";
import errorTypeHandler from "../utils/errorTypes";
import fileSignaturesChekcer from "../utils/fileSignatureChecker";

// SHARED BY THE CLICK-TO-BROWSE INPUT AND DRAG & DROP, SO A DROPPED FILE PASSES THE SAME CHECKS.
export default async function handleFileChange(
  THE_FILE: File | undefined,
  setFile: React.Dispatch<React.SetStateAction<File | undefined>>,
  setErrorCode: React.Dispatch<React.SetStateAction<number>>
): Promise<void> {
  if (!THE_FILE) return;

  const FILE_SIGNATURE: boolean = await fileSignaturesChekcer(
    THE_FILE,
    THE_FILE.name.slice(THE_FILE.name.lastIndexOf("."))
  );

  const FORMAT: boolean = supportedFormatsChecker(THE_FILE);

  const SIZE: boolean = sizeLimitChecker(THE_FILE);

  // CHECK IF EVERYTHING IS OKAY.
  if (FORMAT === true && FILE_SIGNATURE === true && SIZE === true) {
    setFile(THE_FILE);
  }
  // SET THE ERROR CODE IF SOMETHING IS WRONG.
  else {
    setErrorCode(errorTypeHandler(FORMAT, FILE_SIGNATURE, SIZE));
  }
}
