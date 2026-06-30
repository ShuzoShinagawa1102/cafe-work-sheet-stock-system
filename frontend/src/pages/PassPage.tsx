import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { WorkPass } from "../types/pass";
import { getActivePass, saveActivePass, clearActivePass } from "../data/passStorage";

/** ダミーQRコード（CSSグリッドで市松模様を生成）。 */
function DummyQR() {
  const cells = Array.from({ length: 49 }, (_, i) => {
    // 疑似乱数的なパターン（固定なので再描画でも安定）
    const on = (i * 7 + ((i % 5) * 3) + (i % 3)) % 2 === 0;
    return <span key={i} className={`qr-cell${on ? " qr-cell--on" : ""}`} />;
  });
  return <div className="dummy-qr">{cells}</div>;
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function PassPage() {
  const navigate = useNavigate();
  const [pass, setPass] = useState<WorkPass | null>(getActivePass);
  const [remaining, setRemaining] = useState<number>(0);

  // 1分単位で残り時間を更新（30秒ごとに再計算）
  useEffect(() => {
    if (!pass) return;
    const update = () => {
      const ms = new Date(pass.endsAt).getTime() - Date.now();
      setRemaining(Math.max(0, Math.ceil(ms / 60_000)));
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, [pass]);

  const extend = () => {
    if (!pass) return;
    const newEnds = new Date(new Date(pass.endsAt).getTime() + 30 * 60_000);
    const updated: WorkPass = {
      ...pass,
      endsAt: newEnds.toISOString(),
      minutes: pass.minutes + 30,
    };
    saveActivePass(updated);
    setPass(updated);
  };

  const finish = () => {
    clearActivePass();
    setPass(null);
  };

  if (!pass) {
    return (
      <div className="page">
        <header className="app-header">
          <h1 className="app-header__title">パス</h1>
        </header>
        <div className="empty-state">
          <span className="empty-state__emoji">🎫</span>
          <p className="empty-state__title">現在利用中のパスはありません</p>
          <p className="empty-state__sub">店舗を探して作業利用を始めましょう。</p>
          <button className="btn btn--primary" onClick={() => navigate("/search")}>
            近くの店舗を探す
          </button>
          <button className="btn btn--ghost" onClick={() => navigate("/")}>
            ホームに戻る
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="app-header">
        <h1 className="app-header__title">利用中のトマリギパス</h1>
      </header>

      <div className="page__padded">
        <div className="pass-card">
          <div className="pass-card__store">{pass.storeName}</div>
          <div className="pass-card__seat">席：{pass.seatArea}</div>

          <div className="pass-card__remaining">
            <span className="pass-card__remaining-value">{remaining}</span>
            <span className="pass-card__remaining-unit">分</span>
            <span className="pass-card__remaining-label">残り</span>
          </div>

          <div className="pass-card__times">
            <span>利用時間 {pass.minutes}分</span>
            <span>終了予定 {formatTime(pass.endsAt)}</span>
          </div>

          <DummyQR />
          <p className="pass-card__qr-note">入店時にこのコードを提示してください</p>

          {remaining === 0 && (
            <p className="pass-card__expired">利用時間が終了しました。延長または利用終了してください。</p>
          )}

          <div className="pass-card__rules">
            <h3>店舗ルール</h3>
            <ul>
              {pass.rules.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>
        </div>

        <div className="pass-actions">
          <button className="btn btn--secondary" onClick={extend}>
            30分延長する
          </button>
          <button className="btn btn--danger" onClick={finish}>
            利用を終了する
          </button>
        </div>
      </div>
    </div>
  );
}
