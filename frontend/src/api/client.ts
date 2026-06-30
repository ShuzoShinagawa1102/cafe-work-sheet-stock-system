import type { Store } from "../types/store";

const API_BASE = "http://localhost:8000/api";

export interface SearchParams {
  q?: string;
  duration?: number;
  atmosphere?: string;
  feature?: string;
  available?: boolean;
}

/** API共通のfetchラッパー。エラー時は分かりやすいメッセージを投げる。 */
async function request<T>(path: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`);
  } catch {
    throw new Error(
      "バックエンドに接続できませんでした。`docker compose up --build` でAPIサーバーが起動しているか確認してください。"
    );
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("対象のデータが見つかりませんでした。");
    }
    throw new Error(`APIエラーが発生しました（ステータス: ${response.status}）。`);
  }

  return (await response.json()) as T;
}

/** 全店舗を取得する。 */
export function fetchStores(): Promise<Store[]> {
  return request<Store[]>("/stores/");
}

/** IDを指定して店舗詳細を取得する。 */
export function fetchStoreById(id: number): Promise<Store> {
  return request<Store>(`/stores/${id}/`);
}

/** 条件を指定して店舗を検索する。 */
export function searchStores(params: SearchParams): Promise<Store[]> {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  if (params.duration) query.set("duration", String(params.duration));
  if (params.atmosphere) query.set("atmosphere", params.atmosphere);
  if (params.feature) query.set("feature", params.feature);
  if (params.available) query.set("available", "true");

  const qs = query.toString();
  return request<Store[]>(`/stores/search/${qs ? `?${qs}` : ""}`);
}
