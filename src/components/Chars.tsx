export default function Chars({ text }: { text: string }) {
  return <>{Array.from(text).map((c, i) => <span key={i} data-char style={{ display: "inline-block", whiteSpace: "pre" }}>{c}</span>)}</>;
}
