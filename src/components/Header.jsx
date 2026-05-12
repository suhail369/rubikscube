const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "333", label: "3x3x3", href: "#333" },
  { id: "222", label: "2x2x2", href: "#222" },
  { id: "pro", label: "Pros", href: "#pro" },
  { id: "bigcubes", label: "Big Cubes", href: "#bigcubes" },
  { id: "mega", label: "Funky", href: "#mega" },
  { id: "bonusstuff", label: "Bonus", href: "#bonusstuff" },
];

export default function Header({ activeTab }) {
  return (
    <nav
      aria-label="Primary"
      className="mx-auto h-[43px] w-full max-w-[960px] overflow-x-auto shadow-[0_4px_5px_rgba(0,0,0,0.2)]"
    >
      <ul className="flex min-w-[960px] list-none p-0">
        {navItems.map((item, index) => {
          const active = activeTab === item.id;
          const isFirst = index === 0;
          const isLast = index === navItems.length - 1;

          return (
            <li key={item.id} className="m-0 block p-0">
              <a
                href={item.href}
                className={[
                  "block h-[43px] w-[136px] bg-[#17248a] px-[15px] pb-2 pt-[10px] text-center text-[90%] font-bold text-[#cccccc] no-underline",
                  "bg-gradient-to-b from-[#17248a] to-[#1b2aa2] text-shadow-sm transition-all duration-300",
                  "hover:bg-[#2077ee] hover:bg-gradient-to-b hover:from-[#2077ee] hover:to-[#0d4695] hover:text-white focus:bg-[#2077ee] focus:text-white",
                  active
                    ? "bg-[#2077ee] bg-gradient-to-b from-[#2077ee] to-[#0d4695] text-white"
                    : "",
                  isFirst ? "w-[140px] rounded-tl-[10px]" : "",
                  isLast ? "w-[140px] rounded-tr-[10px]" : "",
                ].join(" ")}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
