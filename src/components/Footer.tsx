import { Link } from "react-router-dom";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink pt-16">
      <div className="container-page grid grid-cols-1 gap-12 pb-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="font-display text-2xl font-semibold text-bone">
            Aditya<span className="text-signal">.</span>dev
          </Link>
          <p className="mt-4 max-w-sm font-display text-xl leading-snug text-bone-dim">
            Full-Stack
            <br />
            Developer, building
            <br />
            <span className="accent-italic">reliable</span> products.
          </p>
        </div>

        <div>
          <div className="eyebrow mb-4">Contact</div>
          <ul className="space-y-2 text-sm text-bone-dim">
            <li>
              <a href={`mailto:${profile.email}`} className="transition-colors hover:text-signal">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-signal">
                {profile.phone}
              </a>
            </li>
            <li>{profile.location}</li>
          </ul>
        </div>

        <div>
          <div className="eyebrow mb-4">Sitemap</div>
          <ul className="space-y-2 text-sm text-bone-dim">
            <li>
              <Link to="/" className="transition-colors hover:text-signal">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-signal">
                About
              </Link>
            </li>
            <li>
              <Link to="/projects" className="transition-colors hover:text-signal">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-signal">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="hairline">
        <div className="container-page flex flex-col-reverse items-center justify-between gap-4 py-6 text-xs text-bone-dim md:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-signal">
              GitHub ↗
            </a>
            <a href="#" className="transition-colors hover:text-signal">
              LinkedIn ↗
            </a>
            <a href="#" className="transition-colors hover:text-signal">
              Twitter ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
