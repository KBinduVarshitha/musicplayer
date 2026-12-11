
function MusicPlayer({
  currentSong,
  getSongName,
  isPlaying,
  togglePlay,
  playNext,
  playPrevious,
  currentTime,
  duration,
  formatTime,
  progress,
  handleSeek,
  isMuted,
  volume,
  toggleMute,
  handleVolumeChange,
}) {
  return (
    <div className="playbar">
      {/* Seek bar */}
      <div className="seekbar" onClick={handleSeek}>
        <div
          className="circle"
          style={{ left: `${progress}%` }}
        />
      </div>

      <div className="abovebar">
        {/* Current song information */}
        <div className="songinfo">
          {currentSong ? getSongName(currentSong) : "Select a song"}
        </div>

        {/* Playback buttons */}
        <div className="songbtn">
          <img
            id="prev"
            src={`${import.meta.env.BASE_URL}img/prev.svg`}
            alt="Previous"
            onClick={playPrevious}
          />

          <img
            id="play"
            src={isPlaying ? `${import.meta.env.BASE_URL}img/pause.svg` : `${import.meta.env.BASE_URL}img/play.svg`}
            alt={isPlaying ? "Pause" : "Play"}
            onClick={togglePlay}
          />

          <img
            id="next"
            src={`${import.meta.env.BASE_URL}img/next.svg`}
            alt="Next"
            onClick={playNext}
          />
        </div>

        {/* Time and volume */}
        <div className="timeval">
          <div className="songtime">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          <div className="volume">
            <img
              src={
                isMuted || volume === 0
                  ? `${import.meta.env.BASE_URL}img/mute.svg`
                  : `${import.meta.env.BASE_URL}img/volume.svg`
              }
              alt="Volume"
              onClick={toggleMute}
            />

            <div className="range">
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MusicPlayer;
