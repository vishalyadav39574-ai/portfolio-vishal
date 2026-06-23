import "../styles/style.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">MyPortfolio</h2>
      <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  );
}

export default Header;