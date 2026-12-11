
function AlbumCard({ album, onAlbumClick }) {
  return (
    <div
      data-folder={album.folder}
      className="card"
      onClick={() => onAlbumClick(album)}
    >
      <div className="play">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="44"
          height="44"
          viewBox="0 0 24 24"
        >
          <circle
            cx="12"
            cy="12"
            r="11"
            fill="#ff8c00"
          />

          <path
            d="M9 7.5L17 12L9 16.5Z"
            fill="black"
          />
        </svg>
      </div>

      <img
        src={`${import.meta.env.BASE_URL}songs/${encodeURIComponent(
          album.folder
        )}/${encodeURIComponent(album.cover)}`}
        alt={album.title}
      />

      <h2>{album.title}</h2>
      <p>{album.description}</p>
    </div>
  );
}

export default AlbumCard;
