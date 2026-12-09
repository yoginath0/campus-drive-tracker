function Navbar({ onAddApplication }) {
  return (
    <header className="navbar">

      <div className="brand-area">
        <h1 className="logo">
          JobTrack
        </h1>

        <p className="tagline">
          Keep your job search organized.
        </p>
      </div>

      <button
        type="button"
        className="add-btn"
        onClick={onAddApplication}
      >
        + Add Application
      </button>

    </header>
  );
}

export default Navbar;