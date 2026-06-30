import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "ホーム", icon: "🏠", end: true },
  { to: "/search", label: "探す", icon: "🔍", end: false },
  { to: "/pass", label: "パス", icon: "🎫", end: false },
  { to: "/settings", label: "設定", icon: "⚙️", end: false },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `bottom-nav__item${isActive ? " bottom-nav__item--active" : ""}`
          }
        >
          <span className="bottom-nav__icon">{item.icon}</span>
          <span className="bottom-nav__label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
