import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Store } from "../types/store";
import type { WorkPass } from "../types/pass";
import { fetchStoreById } from "../api/client";
import { getStatusInfo } from "../data/status";
import { saveActivePass } from "../data/passStorage";
import Tag from "../components/Tag";

const SEAT_AREAS = ["窓側エリア A-3", "中央テーブル B-1", "カウンター C-5", "静音エリア D-2"];

export default function StoreDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchStoreById(Number(id))
      .then((s) => {
        setStore(s);
        setSelectedMinutes(s.plans[0]?.minutes ?? null);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const startUsing = () => {
    if (!store || selectedMinutes == null) return;
    const plan = store.plans.find((p) => p.minutes === selectedMinutes);
    if (!plan) return;

    const startedAt = new Date();
    const endsAt = new Date(startedAt.getTime() + plan.minutes * 60_000);
    const seatArea = SEAT_AREAS[Math.floor(Math.random() * SEAT_AREAS.length)];

    const pass: WorkPass = {
      storeId: store.id,
      storeName: store.name,
      minutes: plan.minutes,
      price: plan.price,
      startedAt: startedAt.toISOString(),
      endsAt: endsAt.toISOString(),
      seatArea,
      rules: store.rules,
    };
    saveActivePass(pass);
    navigate("/pass");
  };

  if (loading) return <div className="page"><p className="state-msg">読み込み中…</p></div>;
  if (error) return <div className="page"><p className="state-msg state-msg--error">{error}</p></div>;
  if (!store) return null;

  const status = getStatusInfo(store);
  const canUse = status.kind !== "unavailable";

  return (
    <div className="page">
      <header className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>← 戻る</button>
      </header>

      <div className="detail-hero">
        <span className="detail-hero__emoji">☕</span>
      </div>

      <div className="page__padded">
        <div className="detail-title-row">
          <div>
            <h1 className="detail-title">{store.name}</h1>
            <p className="detail-meta">{store.category}・{store.area}・{store.distance}</p>
          </div>
          <span className={`status-badge status-badge--${status.kind}`}>{status.label}</span>
        </div>

        <p className="detail-desc">{store.description}</p>

        <div className="ai-panel">
          <div className="ai-panel__title">🤖 AI開放ステータス</div>
          <p className="ai-panel__msg">{store.aiMessage}</p>
          <div className="ai-panel__grid">
            <div><span className="ai-k">店舗負荷</span><span className="ai-v">{store.aiLoad}</span></div>
            <div><span className="ai-k">推奨利用時間</span><span className="ai-v">{store.aiRecommendedMinutes}分以内</span></div>
            <div><span className="ai-k">混雑予測</span><span className="ai-v">{store.aiForecast}</span></div>
          </div>
        </div>

        <div className="detail-stats">
          <div className="stat-box">
            <span className="stat-box__value">{store.availableSeats} / {store.maxWorkSeats}</span>
            <span className="stat-box__label">空き席 / 最大開放席</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{store.crowdLabel}</span>
            <span className="stat-box__label">混雑度</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">〜{store.availableUntil}</span>
            <span className="stat-box__label">利用可能時間</span>
          </div>
        </div>

        <section className="detail-section">
          <h2 className="section-title">雰囲気</h2>
          <div className="tag-row">
            {store.atmosphere.map((a) => <Tag key={a} label={a} variant="atmosphere" />)}
          </div>
        </section>

        <section className="detail-section">
          <h2 className="section-title">設備</h2>
          <div className="tag-row">
            {store.features.map((f) => <Tag key={f} label={f} variant="feature" />)}
          </div>
        </section>

        <section className="detail-section">
          <h2 className="section-title">店舗ルール</h2>
          <ul className="rule-list">
            {store.rules.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <p className="min-order">最低注文：{store.minOrder}</p>
        </section>

        <section className="detail-section">
          <h2 className="section-title">利用プラン</h2>
          <div className="plan-grid">
            {store.plans.map((plan) => (
              <button
                key={plan.minutes}
                className={`plan-card${selectedMinutes === plan.minutes ? " plan-card--active" : ""}`}
                onClick={() => setSelectedMinutes(plan.minutes)}
                disabled={!canUse}
              >
                <span className="plan-card__min">{plan.minutes}分</span>
                <span className="plan-card__price">{plan.price}円</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="detail-cta">
        <button
          className="btn btn--primary btn--block"
          onClick={startUsing}
          disabled={!canUse || selectedMinutes == null}
        >
          {canUse ? "この店舗で利用開始" : "現在は受付停止中です"}
        </button>
      </div>
    </div>
  );
}
