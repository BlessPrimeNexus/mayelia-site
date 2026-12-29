export const SOCIAL: Record<string, { label: string; d: string }> = {
  instagram: { label: "Instagram", d: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6" },
  facebook: { label: "Facebook", d: "M9 8H6v4h3v12h5V12h3.6l.4-4h-4V6.3c0-.9.2-1.5 1.6-1.5H18V0h-3.8C10.6 0 9 1.6 9 4.6V8" },
  telegram: { label: "Telegram", d: "M9.8 15.6l-.4 5.6c.6 0 .8-.3 1.1-.6l2.7-2.5 5.5 4c1 .6 1.7.3 2-.9L24 3.5c.3-1.4-.5-2-1.5-1.6L1.3 10.2C0 10.7 0 11.5 1.1 11.8l5.4 1.7L19 6.2c.6-.4 1.1-.2.7.2L9.8 15.6z" },
  youtube: { label: "YouTube", d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" },
};

export function SocialLinks({ links }: { links: Record<string, string> }) {
  return (
    <ul className="socials">
      {Object.entries(links).map(([k, href]) => (
        <li key={k}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={SOCIAL[k].label} title={SOCIAL[k].label}>
            <svg viewBox="0 0 24 24" aria-hidden><path d={SOCIAL[k].d} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
