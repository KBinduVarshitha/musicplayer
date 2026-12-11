function SidebarHeader({ setShowSearch, setSidebarOpen }) {
  return (
    <div className="home bg-grey rounded m-1 p-1">
      <div className="sidebar-header">
        <div className="logo">
          <img src={`${import.meta.env.BASE_URL}img/logo.png`} alt="Logo" />Music Player
        </div> 

        <button
          className="sidebar-nav-btn"
          onClick={() => {
            setShowSearch(false);
            setSidebarOpen(false);
          }}
        >
          <img src={`${import.meta.env.BASE_URL}img/home.svg`} alt="Home" />
          <span>Home</span>
        </button>

        <button
          className="sidebar-nav-btn"
          onClick={() => {
            setShowSearch(true);
            setSidebarOpen(false);
          }}
        >
          <img src={`${import.meta.env.BASE_URL}img/search.svg`} alt="Search" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
}

export default SidebarHeader;