function HomeView({ questions, onSelectPage }) {
  return (
    <section className="card">
      <h1 className="page-title">React Assignment</h1>
      <p className="page-subtitle">Welcome to My React Assignment</p>

      <div className="home-list">
        {questions.map((question) => (
          <button
            key={question.id}
            type="button"
            className="home-btn"
            onClick={() => onSelectPage(question.id)}
          >
            {question.title}
          </button>
        ))}
      </div>
    </section>
  );
}

export default HomeView;
