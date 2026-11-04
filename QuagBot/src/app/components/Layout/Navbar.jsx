import { usePathname } from 'next/navigation';
import UserMenu from '../User/UserMenu';

import { Home, CircleQuestionMark } from 'lucide-react';

function Navbar() {
  const iconSize = 16
  const pathname = usePathname()

  return (
    <header className="flex items-center justify-between shrink-0 border-b border-important-border/20 bg-navbar-bg px-4 py-2">
      <div className='flex shrink-0 items-center gap-2'>
        <span className="text-[1.05rem] font-semibold">QuagBot</span>
        <img className='size-9 object-contain' src='/QuagBotLogo.png' alt='' ></img>
      </div>
      <nav className="flex items-center gap-2 sm:gap-4">
        <NavbarLink href="/" name="Home" pn={pathname} icon={<Home size={iconSize} />} />
        <NavbarLink href="/about" name="About" pn={pathname} icon={<CircleQuestionMark size={iconSize} />} />
      </nav>
      <UserMenu name="Account" />
    </header>
  );
}

// The active link gets a fading underline drawn with ::after.
const LINK_BASE = "flex items-center gap-[5px] text-[0.9rem] text-text-muted hover:text-text"
const LINK_ACTIVE = "relative after:absolute after:bottom-[-6px] after:left-0 after:h-[2px] after:w-full after:bg-[linear-gradient(to_right,transparent,black_25%,black_75%,transparent)]"

function NavbarLink({ href, name, pn, icon }) {
  return <a href={href} title={name} className={`${LINK_BASE} ${pn == href ? LINK_ACTIVE : ""}`.trim()}>{icon}<span className="max-[480px]:sr-only">{name}</span></a>
}

export default Navbar;
