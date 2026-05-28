import "./App.css";

function App() {
  const students = [
    {
      id: 1,
      name: "Nadhif",
      hobby: "Cyber Security",
      dream: "SOC Analyst",
      image:
        "https://i.pravatar.cc/150?img=1",
    },

    {
      id: 2,
      name: "Rafi",
      hobby: "Playing Games",
      dream: "Frontend Developer",
      image:
        "https://i.pravatar.cc/150?img=2",
    },

    {
      id: 3,
      name: "Bara",
      hobby: "Fomo",
      dream: "Investor",
      image:
        "https://i.pravatar.cc/150?img=3",
    },
  ];

  return (
    <div className="container">
      <h1>Student Card</h1>

      <div className="card-grid">
        {students.map((student) => (
          <div className="card" key={student.id}>
            <img
              src={student.image}
              alt={student.name}
            />

            <h2>{student.name}</h2>

            <p>
              Hobby: {student.hobby}
            </p>

            <p>
              Dream: {student.dream}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;