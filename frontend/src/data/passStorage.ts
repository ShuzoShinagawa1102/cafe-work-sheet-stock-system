import type { WorkPass } from "../types/pass";

const PASS_KEY = "tomarigi_active_pass";

/** 利用中パスを取得する。なければ null。 */
export function getActivePass(): WorkPass | null {
  const raw = localStorage.getItem(PASS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as WorkPass;
  } catch {
    return null;
  }
}

/** 利用中パスを保存する。 */
export function saveActivePass(pass: WorkPass): void {
  localStorage.setItem(PASS_KEY, JSON.stringify(pass));
}

/** 利用中パスを削除する（利用終了）。 */
export function clearActivePass(): void {
  localStorage.removeItem(PASS_KEY);
}
