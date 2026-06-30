import type { Store } from "../types/store";

export type StatusKind = "available" | "limited" | "unavailable";

export interface StatusInfo {
  kind: StatusKind;
  label: string;
}

/** 店舗の作業利用状態を判定する。ピンの色やバッジに使う。 */
export function getStatusInfo(store: Store): StatusInfo {
  if (!store.isWorkAvailable || store.availableSeats <= 0) {
    return { kind: "unavailable", label: "受付停止" };
  }
  if (store.crowdLevel === "high") {
    return { kind: "limited", label: "残りわずか" };
  }
  return { kind: "available", label: "作業利用OK" };
}
