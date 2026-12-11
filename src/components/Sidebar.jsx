
import SidebarHeader from "./SidebarHeader";

function Sidebar({
    songs,
    currentSong,
    playSong,
    showSearch,
    setShowSearch,
    sidebarOpen,
    setSidebarOpen,
}) {
    function getSongName(song) {
        try {
            return decodeURIComponent(song).replace(/\.mp3$/i, "");
        } catch {
            return song.replace(/\.mp3$/i, "");
        }
    }

    return (
        <div
            className="left"
            style={{ left: sidebarOpen ? "0" : "" }}
        >
            <div className="close">
                <img
                    src={`${import.meta.env.BASE_URL}img/close.svg`}
                    alt="Close"
                    onClick={() => setSidebarOpen(false)}
                />
            </div>

            {/* Home and Search */}
            <SidebarHeader setShowSearch={setShowSearch} setSidebarOpen={setSidebarOpen} />

            {/* Your Library */}
            <div className="library bg-grey rounded m-1 p-1">
                <div className="heading">
                    <img
                        src={`${import.meta.env.BASE_URL}img/playlist.svg`}
                        alt="Library"
                    />
                    <h2>Your library</h2>
                </div>

                <div className="songlist">
                    <ul>
                        {songs.map((song, index) => (
                            <li
                                key={`${song}-${index}`}
                                onClick={() => playSong(song)}
                                className={
                                    currentSong === song ? "active-song" : ""
                                }
                            >
                                <img
                                    className="invert"
                                    width="34"
                                    src={`${import.meta.env.BASE_URL}img/music.svg`}
                                    alt="Music"
                                />

                                <div className="info">
                                    <div>{getSongName(song)}</div>
                                    {/* <div>Music</div> */}
                                </div>

                                <div className="playnow">
                                    {/* <span>Play Now</span> */}
                                    <img src={`${import.meta.env.BASE_URL}img/play.svg`} alt="Play" />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer">
                    <a href="#">Legal</a>
                    <a href="#">Privacy</a>
                    <a href="#">About</a>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
