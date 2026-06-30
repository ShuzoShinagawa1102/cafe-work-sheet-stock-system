import { useEffect, useState } from "react";
import type { Store } from "../types/store";
import { searchStores } from "../api/client";
import SearchBar from "../components/SearchBar";
import StoreCard from "../components/StoreCard";

const DURATIONS = [30, 60, 90, 120];
const ATMOSPHERES = ["静か", "集中向き", "ほどよく賑やか", "会話OK", "Web会議OK"];
const FEATURES = ["Wi-Fi", "電源", "広めの席", "駅近", "禁煙"];

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [duration, setDuration] = useState<number | null>(null);
  const [atmosphere, setAtmosphere] = useState<string | null>(null);
  const [feature, setFeature] = useState<string | null>(null);
  const [available, setAvailable] = useState(false);

  const [results, setResults] = useState<Store[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runSearch = () => {
    setLoading(true);
    setError(null);
    searchStores({
      q: q || undefined,
      duration: duration ?? undefined,
      atmosphere: atmosphere ?? undefined,
      feature: feature ?? undefined,
      available: available || undefined,
    })
      .then(setResults)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  };

  // 条件が変わるたびに自動で再検索する
  useEffect(() => {
    runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, atmosphere, feature, available]);

  // 初回ロード
  useEffect(() => {
    runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = <T,>(current: T | null, value: T, setter: (v: T | null) => void) => {
    setter(current === value ? null : value);
  };

  return (
    <div className="page">
      <header className="app-header">
        <h1 className="app-header__title">探す</h1>
        <p className="app-header__sub">条件で作業できる店舗を探す</p>
      </header>

      <div className="page__padded">
        <SearchBar value={q} onChange={setQ} onSubmit={runSearch} />

        <div className="filter-group">
          <h3 className="filter-group__title">滞在時間</h3>
          <div className="chip-row">
            {DURATIONS.map((d) => (
              <button
                key={d}
                className={`chip${duration === d ? " chip--active" : ""}`}
                onClick={() => toggle(duration, d, setDuration)}
              >
                {d}分
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3 className="filter-group__title">雰囲気</h3>
          <div className="chip-row">
            {ATMOSPHERES.map((a) => (
              <button
                key={a}
                className={`chip${atmosphere === a ? " chip--active" : ""}`}
                onClick={() => toggle(atmosphere, a, setAtmosphere)}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3 className="filter-group__title">設備</h3>
          <div className="chip-row">
            {FEATURES.map((f) => (
              <button
                key={f}
                className={`chip${feature === f ? " chip--active" : ""}`}
                onClick={() => toggle(feature, f, setFeature)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3 className="filter-group__title">状態</h3>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />
            <span>今すぐ使える店舗のみ表示（混雑中・受付停止を除外）</span>
          </label>
        </div>
      </div>

      <section className="page__padded">
        <h2 className="section-title">
          検索結果{!loading && `（${results.length}件）`}
        </h2>
        {loading && <p className="state-msg">検索中…</p>}
        {error && <p className="state-msg state-msg--error">{error}</p>}
        {!loading && !error && results.length === 0 && (
          <p className="state-msg">条件に一致する店舗がありませんでした。</p>
        )}
        <div className="store-list">
          {results.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>
    </div>
  );
}
