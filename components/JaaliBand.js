export default function JaaliBand({ variant = "" }) {
  return <div className={`jaali-band${variant ? ` jaali-band--${variant}` : ""}`} />;
}
