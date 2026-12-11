import Header from "./components/Header";
import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import AlbumCard from "./components/AlbumCard";
import Search from "./components/Search";
import MusicPlayer from "./components/MusicPlayer";

// Convert seconds into MM:SS format
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

// Safely display song names
function getSongName(song) {
  try {
    return decodeURIComponent(song).replace(/\.mp3$/i, "");
  } catch {
    return song.replace(/\.mp3$/i, "");
  }
}

function App() {
  // Audio reference
  const audioRef = useRef(null);

  // Application states
  const [albums, setAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [albumSongCatalog, setAlbumSongCatalog] = useState([]);

  const [currentSong, setCurrentSong] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [loading, setLoading] = useState(true);

  // 1. Load all albums from albums.json
  useEffect(() => {
    async function loadAlbums() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}songs/albums.json`);

        if (!response.ok) {
          throw new Error("Unable to load albums.json");
        }

        const data = await response.json();

        setAlbums(data);

        // Select the first album as the default album
        const defaultAlbum =
          data.find((album) => album.folder === "Pop") || data[0];

        if (defaultAlbum) {
          setSelectedAlbum(defaultAlbum);
        }
      } catch (error) {
        console.error("Error loading albums:", error);
      } finally {
        setLoading(false);
      }
    }

    loadAlbums();
  }, []);

  // 2. Load songs whenever the selected album changes
  useEffect(() => {
    if (!selectedAlbum) return;

    async function loadSongs() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}songs/${encodeURIComponent(
            selectedAlbum.folder
          )}/info.json`
        );
        if (!response.ok) {
          throw new Error("Unable to load album songs");
        }

        const data = await response.json();

        setSongs(data.songs || []);
      } catch (error) {
        console.error("Error loading songs:", error);
        setSongs([]);
      }
    }

    loadSongs();
  }, [selectedAlbum]);

  // 3. Load songs from every album for search functionality

  // 3. Load songs from every album for search functionality
  useEffect(() => {
    if (albums.length === 0) return;

    async function loadAllAlbumSongs() {
      try {
        const catalog = await Promise.all(
          albums.map(async (album) => {
            const response = await fetch(
              `${import.meta.env.BASE_URL}songs/${encodeURIComponent(album.folder)}/info.json`
            );

            if (!response.ok) {
              throw new Error(
                `Unable to load songs for ${album.title}`
              );
            }

            const data = await response.json();

            return {
              album: album,
              songs: data.songs || [],
            };
          })
        );

        setAlbumSongCatalog(catalog);
      } catch (error) {
        console.error("Error loading search catalog:", error);
        setAlbumSongCatalog([]);
      }
    }

    loadAllAlbumSongs();
  }, [albums]);


  // 4. Play a selected song
  function playSong(song, album = selectedAlbum) {
    const audio = audioRef.current;

    if (!audio || !song || !album) return;

    const songPath = `${import.meta.env.BASE_URL}songs/${encodeURIComponent(
      album.folder
    )}/${encodeURIComponent(song)}`;

    audio.src = songPath;
    audio.load();

    setSelectedAlbum(album);
    setCurrentSong(song);
    setCurrentTime(0);
    setDuration(0);

    audio.play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((error) => {
        console.error("Unable to play song:", error);
        setIsPlaying(false);
      });
  }

  // 5. Play or pause
  function togglePlay() {
    const audio = audioRef.current;

    if (!audio || !currentSong) return;

    if (audio.paused) {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch((error) => console.error(error));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  // 6. Play next song
  function playNext() {
    if (songs.length === 0) return;

    const currentIndex = songs.indexOf(currentSong);
    const nextIndex = (currentIndex + 1) % songs.length;

    playSong(songs[nextIndex]);
  }

  // 7. Play previous song
  function playPrevious() {
    if (songs.length === 0) return;

    const currentIndex = songs.indexOf(currentSong);
    const previousIndex =
      (currentIndex - 1 + songs.length) % songs.length;

    playSong(songs[previousIndex]);
  }

  // 8. Update current playback time
  function handleTimeUpdate() {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }

  // 9. Get audio duration
  function handleLoadedMetadata() {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  }

  // 10. Update seek bar position
  function handleSeek(event) {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(duration) || duration <= 0) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const percent = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width)
    );

    audio.currentTime = percent * duration;
    setCurrentTime(percent * duration);
  }

  // 11. Volume control
  function handleVolumeChange(event) {
    const newVolume = Number(event.target.value);

    setVolume(newVolume);
    setIsMuted(newVolume === 0);

    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
      audioRef.current.muted = false;
    }
  }

  // 12. Mute and unmute
  function toggleMute() {
    const audio = audioRef.current;

    if (!audio) return;

    if (isMuted) {
      const restoredVolume = volume === 0 ? 10 : volume;

      audio.muted = false;
      audio.volume = restoredVolume / 100;

      setVolume(restoredVolume);
      setIsMuted(false);
    } else {
      audio.muted = true;
      setIsMuted(true);
    }
  }

  // 13. Keep audio volume synchronized with React state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);


  const searchResults = (() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    const uniqueSongs = new Map();

    albumSongCatalog.forEach(({ album, songs }) => {
      songs.forEach((song) => {
        const songName = getSongName(song);
        const key = songName.trim().toLowerCase();

        if (
          songName.toLowerCase().includes(query) &&
          !uniqueSongs.has(key)
        ) {
          uniqueSongs.set(key, {
            song,
            album,
            albumSongs: songs,
          });
        }
      });
    });

    return Array.from(uniqueSongs.values());
  })();

  // 15. Open an album

  async function openAlbum(album) {
    try {
      // Stop the currently playing song
      if (audioRef.current) {
        audioRef.current.pause();
      }

      setSelectedAlbum(album);
      setCurrentSong("");
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);

      setSearchQuery("");
      setShowSearch(false);
      setSidebarOpen(false);

      // Load the selected album's info.json
      const response = await fetch(
        `${import.meta.env.BASE_URL}songs/${encodeURIComponent(album.folder)}/info.json`
      );

      if (!response.ok) {
        throw new Error("Unable to load album songs");
      }

      const data = await response.json();

      const albumSongs = data.songs || [];

      // Update the song list
      setSongs(albumSongs);

      // Automatically play the first song
      if (albumSongs.length > 0) {
        playSong(albumSongs[0], album);
      }
    } catch (error) {
      console.error("Error opening album:", error);
    }
  }


  // 16. Select a song from search results
  function selectSearchSong(song, album, albumSongs) {
    setSongs(albumSongs);

    setSelectedAlbum(album);

    setSearchQuery("");
    setShowSearch(false);
    setSidebarOpen(false);

    playSong(song, album);
  }

  // Calculate progress percentage
  const progress = duration
    ? (currentTime / duration) * 100
    : 0;

  return (
    <div className="container flex bg-black">

      {/* Audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={playNext}
      />

      {/* LEFT SIDEBAR */}
      <Sidebar
        songs={songs}
        currentSong={currentSong}
        playSong={playSong}
        setShowSearch={setShowSearch}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* RIGHT MAIN SECTION */}
      <div className="right bg-grey rounded">

        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* SEARCH COMPONENT */}
        {showSearch && (
          <Search
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            searchResults={searchResults}
            getSongName={getSongName}
            onSelectSong={selectSearchSong}
          />
        )}


        {/* ALBUMS SECTION */}
        {!showSearch && (
          <div className="playlists">
            <h1>Playlists</h1>

            {loading && <p>Loading albums...</p>}

            <div className="cardcontainer">


              {albums.map((album) => (
                <AlbumCard
                  key={album.folder}
                  album={album}
                  onAlbumClick={openAlbum}
                />
              ))}


            </div>
          </div>
        )}
        {/* MUSIC PLAYER */}
        <MusicPlayer
          currentSong={currentSong}
          getSongName={getSongName}
          isPlaying={isPlaying}
          togglePlay={togglePlay}
          playNext={playNext}
          playPrevious={playPrevious}
          currentTime={currentTime}
          duration={duration}
          formatTime={formatTime}
          progress={progress}
          handleSeek={handleSeek}
          isMuted={isMuted}
          volume={volume}
          toggleMute={toggleMute}
          handleVolumeChange={handleVolumeChange}
        />
      </div>
    </div>
  );
}

export default App;
