import { Mail, Phone } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-4 pt-10 pb-6 border-t border-plum/10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg font-semibold text-plum">{profile.name}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 font-body text-sm text-plum-soft hover:text-violet-deep transition-colors"
          >
            <Mail className="w-4 h-4" /> {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 font-body text-sm text-plum-soft hover:text-violet-deep transition-colors"
          >
            <Phone className="w-4 h-4" /> {profile.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
