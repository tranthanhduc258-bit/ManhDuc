import type { Block } from "@/data/articles";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-pg text-[17px]">
      {blocks.map((b, i) =>
        b.type === "video" ? (
          <figure key={i} className="my-6">
            <video src={b.src} poster={b.poster} controls playsInline preload="metadata" className="aspect-video w-full rounded-2xl bg-black shadow-[0_18px_40px_-24px_rgba(30,58,120,.6)]" />
            {b.caption && <figcaption className="mt-2 text-center text-sm text-ink/65">{b.caption}</figcaption>}
          </figure>
        ) : b.type === "h2" ? <h2 key={i}>{b.text}</h2> : b.type === "ul" ? (
          <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
        ) : <p key={i}>{b.text}</p>,
      )}
    </div>
  );
}
