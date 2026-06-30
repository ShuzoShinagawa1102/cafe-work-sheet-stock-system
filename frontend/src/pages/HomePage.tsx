import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Store } from "../types/store";
import { fetchStores } from "../api/client";
import MockMap from "../components/MockMap";
import SearchBar from "../components/SearchBar";
import StoreCard from "../components/StoreCard";

export default function HomePage() {
  const navigate = useNavigate();
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStores()
      .then(setStores)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <header className="app-header">
        <h1 className="app-header__title">トマリギ</h1>
        <p className="app-header__sub">いま作業していい場所を見つけよう</p>
      </header>

      <div className="page__padded">
        <SearchBar
          value=""
          onChange={() => {}}
          readOnly
          onClick={() => navigate("/search")}
        />
      </div>

      {loading && <p className="state-msg">読み込み中…</p>}
      {error && <p className="state-msg state-msg--error">{error}</p>}

      {!loading && !error && (
        <>
          <section className="page__padded">
            <h2 className="section-title">近くのトマリギ</h2>
            <MockMap stores={stores} />
          </section>

          <section className="page__padded">
            <h2 className="section-title">店舗一覧</h2>
            <div className="store-list">
              {stores.map((store) => (
                <StoreCard key={store.id} store={store} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
