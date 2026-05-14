export function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" role="img">
        <circle className="logo-face-fill" cx="32" cy="32" r="22" />
        <path className="logo-orbit" d="M12 38C20 53 46 55 55 38" />
        <circle className="logo-eye" cx="24.5" cy="27" r="3.2" />
        <circle className="logo-eye" cx="39.5" cy="27" r="3.2" />
        <path className="logo-smile" d="M23.5 37C27.4 42.2 36.6 42.2 40.5 37" />
      </svg>
    </span>
  );
}
