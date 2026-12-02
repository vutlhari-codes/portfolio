const socials = [
  { href: "https://github.com/vutlhari-codes", label: "GitHub" },
  { href: "https://www.linkedin.com/in/vutlhari-shiburi-076a98b8", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-600 sm:flex-row">
        <p>© {new Date().getFullYear()} Vutlhari Shiburi. Built with React and .NET.</p>
        <ul className="flex gap-6">
          {socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-zinc-900">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
