interface TagProps {
  label: string;
  variant?: "default" | "feature" | "atmosphere";
}

export default function Tag({ label, variant = "default" }: TagProps) {
  return <span className={`tag tag--${variant}`}>{label}</span>;
}
