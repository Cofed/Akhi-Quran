import { navItems, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-gradient-to-b from-transparent to-emerald-950/20 pb-10 pt-20">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="relative grid h-10 w-10 place-items-center rounded-full border border-emerald-300/30 bg-gradient-to-br from-emerald-500/20 to-gold-400/10 shadow-glow">
                <span className="font-arabic text-xl text-emerald-200">ق</span>
              </div>
              <div className="font-display text-xl">
                <span className="text-white">{site.name.split(" ")[0]} </span>
                <span className="bg-gradient-to-r from-emerald-300 to-gold-300 bg-clip-text text-transparent">
                  with {site.name.split(" ").slice(-1)[0]}
                </span>
              </div>
            </div>
            <p className="muted mt-5 max-w-md text-sm leading-relaxed">
              Live online Qur'an classes for reading, Tajweed, and memorization — taught in a
              respectful, welcoming environment for students of all ages and levels.
            </p>
            <p className="mt-6 rounded-2xl border border-emerald-300/10 bg-emerald-500/5 p-4 text-sm text-emerald-100/90">
              May Allah reward everyone seeking beneficial knowledge.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-white/50">Quick Links</h4>
            <ul className="mt-5 space-y-2 text-sm">
              {navItems
                .filter((n) => ["Schedule", "Pricing", "Contact"].includes(n.label))
                .map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-white/75 transition hover:text-emerald-200">
                      {n.label}
                    </a>
                  </li>
                ))}
              <li>
                <a href="#register" className="text-white/75 transition hover:text-emerald-200">
                  Register
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-white/50">Reach out</h4>
            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <a href={`tel:${site.phoneTel}`} className="text-white/75 hover:text-emerald-200">
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-white/75 hover:text-emerald-200"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-white/50">Live classes via Zoom</li>
            </ul>
          </div>
        </div>

        <div className="hairline my-10" />
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
          </p>
          <p className="arabic-text font-arabic text-base text-emerald-200/70">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
        </div>
      </div>
    </footer>
  );
}
