
export function Logo({ centered = false }: { centered?: boolean }) {
  return (
    <a
      href="#home"
      className="logo"
      style={centered ? { justifyContent: "center", display: "inline-flex" } : undefined}
    >
      <b>
        Imran<span>Israr</span>
      </b>
    </a>
  );
}
