
function Header({ setSidebarOpen }) {
  return (
    <div className="header">
      <div className="nav">
        <img
          className="hamburger"
          src={`${import.meta.env.BASE_URL}img/hamburger.svg`}
          alt="Menu"
          onClick={() => setSidebarOpen(true)}
        />
      </div>

      <div className="buttons">
        <button className="signup">Sign up</button>
        <button className="login">Log in</button>
      </div>
    </div>
  );
}

export default Header;
