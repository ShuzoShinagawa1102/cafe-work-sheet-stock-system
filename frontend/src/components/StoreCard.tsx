import { useNavigate } from "react-router-dom";
import type { Store } from "../types/store";
import { getStatusInfo } from "../data/status";
import Tag from "./Tag";

interface StoreCardProps {
  store: Store;
}

export default function StoreCard({ store }: StoreCardProps) {
  const navigate = useNavigate();
  const status = getStatusInfo(store);

  return (
    <div className="store-card">
      <div className="store-card__header">
        <div>
          <h3 className="store-card__name">{store.name}</h3>
          <p className="store-card__meta">
            {store.category}・{store.area}・{store.distance}
          </p>
        </div>
        <span className={`status-badge status-badge--${status.kind}`}>
          {status.label}
        </span>
      </div>

      <div className="store-card__stats">
        <div className="stat">
          <span className="stat__value">{store.availableSeats}</span>
          <span className="stat__label">空き席</span>
        </div>
        <div className="stat">
          <span className="stat__value">〜{store.availableUntil}</span>
          <span className="stat__label">利用可能</span>
        </div>
        <div className="stat">
          <span className="stat__value">{store.crowdLabel}</span>
          <span className="stat__label">混雑度</span>
        </div>
      </div>

      <div className="store-card__tags">
        {store.atmosphere.map((a) => (
          <Tag key={a} label={a} variant="atmosphere" />
        ))}
        {store.features.map((f) => (
          <Tag key={f} label={f} variant="feature" />
        ))}
      </div>

      <p className="store-card__ai">🤖 {store.aiMessage}</p>

      <div className="store-card__footer">
        <span className="store-card__plan">
          代表プラン: {store.plans[0]?.minutes}分 {store.plans[0]?.price}円〜
        </span>
        <button
          className="btn btn--primary btn--sm"
          onClick={() => navigate(`/store/${store.id}`)}
        >
          詳細を見る
        </button>
      </div>
    </div>
  );
}
