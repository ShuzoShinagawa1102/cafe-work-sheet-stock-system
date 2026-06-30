import Tag from "../components/Tag";

const history = [
  { store: "喫茶トマリギ 吉祥寺店", date: "6/27", minutes: 90 },
  { store: "荻窪サイレントルーム", date: "6/25", minutes: 120 },
  { store: "中野リワークラウンジ", date: "6/22", minutes: 60 },
];

export default function SettingsPage() {
  return (
    <div className="page">
      <header className="app-header">
        <h1 className="app-header__title">設定</h1>
      </header>

      <div className="page__padded">
        <div className="profile-card">
          <span className="profile-card__avatar">🧑‍💻</span>
          <div>
            <div className="profile-card__name">トマリギ ユーザー</div>
            <div className="profile-card__sub">作業利用ライトプラン</div>
          </div>
        </div>

        <section className="settings-section">
          <h2 className="section-title">デフォルト滞在時間</h2>
          <div className="setting-value">90分</div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">好きな雰囲気</h2>
          <div className="tag-row">
            <Tag label="静か" variant="atmosphere" />
            <Tag label="集中向き" variant="atmosphere" />
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">よく使う設備</h2>
          <div className="tag-row">
            <Tag label="Wi-Fi" variant="feature" />
            <Tag label="電源" variant="feature" />
            <Tag label="広めの席" variant="feature" />
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">通知設定</h2>
          <label className="switch-row">
            <input type="checkbox" defaultChecked />
            <span>空席が出たらお知らせ</span>
          </label>
          <label className="switch-row">
            <input type="checkbox" defaultChecked />
            <span>利用終了10分前にリマインド</span>
          </label>
        </section>

        <section className="settings-section">
          <h2 className="section-title">利用履歴</h2>
          <ul className="history-list">
            {history.map((h, i) => (
              <li key={i} className="history-item">
                <span className="history-item__store">{h.store}</span>
                <span className="history-item__meta">{h.date}・{h.minutes}分</span>
              </li>
            ))}
          </ul>
        </section>

        <p className="settings-note">※ デモ用のため、設定値は保存されません。</p>
      </div>
    </div>
  );
}
