
function Search({
  searchQuery,
  setSearchQuery,
  searchResults,
  getSongName,
  onSelectSong,
}) {
  return (
    <div className="search-section">
      <div className="search-heading">
        <h1>Search</h1>
        <p>Find your favourite songs and enjoy listening.</p>
      </div>

      <div className="search-box">
        <img
          src={`${import.meta.env.BASE_URL}img/search.svg`}
          alt="Search"
          className="orange-icon"
        />

        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />

        {searchQuery && (
          <button
            className="clear-search"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <div className="search-results-section">
        {!searchQuery.trim() ? (
          <div className="search-message">
            <h2>Start searching</h2>
            <p>Search for a song by its title.</p>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="search-message">
            <h2>No results found</h2>
            <p>
              We couldn't find any songs matching "{searchQuery}".
            </p>
          </div>
        ) : (
          <>
            <div className="search-results-heading">
              <h2>Songs</h2>
              <span>{searchResults.length} results</span>
            </div>

            <div className="search-results">
              {searchResults.map((result) => (
                <div
                  className="search-result"
                  key={`${result.album.folder}-${result.song}`}
                  onClick={() =>
                    onSelectSong(
                      result.song,
                      result.album,
                      result.albumSongs
                    )
                  }
                >
                  <div className="search-result-image">
                    <img
                      src={`${import.meta.env.BASE_URL}songs/${encodeURIComponent(
                        result.album.folder
                      )}/${encodeURIComponent(result.album.cover)}`}
                      alt={result.album.title}
                    />
                  </div>

                  <div className="search-result-info">
                    <h3>{getSongName(result.song)}</h3>
                    <p>{result.album.title}</p>
                  </div>

                  <div className="search-result-play">
                    <img src={`${import.meta.env.BASE_URL}img/play.svg`} alt="Play song" />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Search;
