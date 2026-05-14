const themes = [
  { primary: "#00eaff", secondary: "#8b5cf6" },
  { primary: "#22c55e", secondary: "#facc15" },
  { primary: "#f472b6", secondary: "#60a5fa" }
];

let index = 0;

export default function Navbar() {
  const changeTheme = () => {
    index = (index + 1) % themes.length;
    const root = document.documentElement;
    root.style.setProperty("--primary", themes[index].primary);
    root.style.setProperty("--secondary", themes[index].secondary);
  };

  return (
    <nav className="navbar">
      <h2>Swaroop</h2>

      <div>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="btn" onClick={changeTheme}>
        Change Theme 🎨
      </button>
    </nav>
  );
}
