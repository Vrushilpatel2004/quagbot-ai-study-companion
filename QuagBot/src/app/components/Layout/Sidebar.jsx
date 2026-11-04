import { sidebarTitle } from "../ui/styles";

// Sidebars are hidden on narrow screens.
function Sidebar({ side, title, children }) {
  const border = side === "left" ? "border-r" : "border-l";

  return (
    <aside className={`flex min-h-0 shrink-0 flex-col overflow-hidden border-border bg-surface px-space-4 py-space-4 max-[900px]:hidden ${border}`}>
      {title && <h2 className={sidebarTitle}>{title}</h2>}
      <div className="flex min-h-0 flex-1 flex-col gap-5">{children}</div>
    </aside>
  );
}

export default Sidebar;
