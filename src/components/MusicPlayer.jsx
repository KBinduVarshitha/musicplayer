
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
            src="/img/prev.svg"
            alt="Previous"
            onClick={playPrevious}
          />

          <img
            id="play"
            src={isPlaying ? "/img/pause.svg" : "/img/play.svg"}
            alt={isPlaying ? "Pause" : "Play"}
            onClick={togglePlay}
          />

          <img
            id="next"
            src="/img/next.svg"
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
                  ? "/img/mute.svg"
                  : "/img/volume.svg"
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
