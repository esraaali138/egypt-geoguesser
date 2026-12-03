import { NavLink } from "react-router";

function Header() {
  const links = [
    { id: 1, title: "الرئيسية", url: "/" },
    { id: 2, title: "أنماط اللعب", url: "/play" },
  ];

  return (
    <header className="">
      {/* logo , links */}
      <div className="flex justify-between w-1/3 ">
        <div className="">
          <img src="" alt="" />
          <span></span>
        </div>

        <nav className="flex gap-2">
          {links.map((link) => (
            <NavLink
              key={link.id}
              className={({ isActive }) =>
                isActive ? "bg-primary text-red-100" : "bg-transparent"
              }
              to={link.url}
              end
            >
              {link.title}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* numbers */}
    </header>
  );
}
//

export default Header;
