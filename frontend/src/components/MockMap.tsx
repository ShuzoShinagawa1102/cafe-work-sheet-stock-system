import { useNavigate } from "react-router-dom";
import type { Store } from "../types/store";
import { getStatusInfo } from "../data/status";

interface MockMapProps {
  stores: Store[];
}

export default function MockMap({ stores }: MockMapProps) {
  const navigate = useNavigate();

  return (
    <div className="mock-map">
      {/* 道路風の装飾ライン */}
      <div className="mock-map__road mock-map__road--h" style={{ top: "40%" }} />
      <div className="mock-map__road mock-map__road--h" style={{ top: "72%" }} />
      <div className="mock-map__road mock-map__road--v" style={{ left: "48%" }} />
      <div className="mock-map__road mock-map__road--v" style={{ left: "76%" }} />

      {stores.map((store) => {
        const status = getStatusInfo(store);
        return (
          <button
            key={store.id}
            className={`map-pin map-pin--${status.kind}`}
            style={{ top: store.mapPosition.top, left: store.mapPosition.left }}
            onClick={() => navigate(`/store/${store.id}`)}
            title={store.name}
          >
            <span className="map-pin__dot" />
            <span className="map-pin__label">{store.name}</span>
          </button>
        );
      })}

      <div className="mock-map__legend">
        <span><i className="dot dot--available" />利用OK</span>
        <span><i className="dot dot--limited" />残りわずか</span>
        <span><i className="dot dot--unavailable" />受付停止</span>
      </div>
    </div>
  );
}
