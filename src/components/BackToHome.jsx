function BackToHome({ onBack }) {
  return (
    <div className="back-home-wrap">
      <button type="button" className="btn btn-dark" onClick={onBack}>
        Back to Home
      </button>
    </div>
  );
}

export default BackToHome;
