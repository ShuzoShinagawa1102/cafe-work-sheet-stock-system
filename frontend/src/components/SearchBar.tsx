interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  readOnly?: boolean;
  onClick?: () => void;
}

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "店舗名・エリア・雰囲気・設備で探す",
  readOnly = false,
  onClick,
}: SearchBarProps) {
  return (
    <form
      className="search-bar"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
    >
      <span className="search-bar__icon">🔍</span>
      <input
        className="search-bar__input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        onClick={onClick}
      />
    </form>
  );
}
