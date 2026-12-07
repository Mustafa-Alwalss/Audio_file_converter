import type React from "react";

// "SERVER" = COULD NOT REACH THE BACKEND, "FAILED" = BACKEND RESPONDED WITH AN ERROR.
export type ConvertResult = "ok" | "failed" | "server";

export default async function formHandler(
  event: React.FormEvent<HTMLFormElement>,
  FILE: File,
  userChoose: string
): Promise<ConvertResult> {
  event.preventDefault();

  const formData: FormData = new FormData();
  formData.append("FILE", FILE);
  formData.append("userChoose", userChoose);

  let request: Response;
  try {
    request = await fetch(`http://localhost:8000/${userChoose}`, {
      method: "POST",
      body: formData,
    });
  } catch {
    // THE REQUEST NEVER REACHED THE SERVER (OFFLINE, SERVER DOWN, CORS, DNS...).
    return "server";
  }

  if (!request.ok) return "failed";

  const blob = await request.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${FILE.name.slice(0, FILE.name.lastIndexOf("."))}.${userChoose}`;
  link.click();
  URL.revokeObjectURL(url);
  return "ok";
}