import "./App.css";

const skills = [
  { skill: "C#", level: "advanced", color: "red" },
  { skill: "Java", level: "advanced", color: "orange" },
  { skill: "React", level: "intermediate", color: "blue" },
  { skill: "Cloud", level: "beginner", color: "blue" },
];
function App() {
  return (
    <div className="card">
      <Avatar photoName="profile.jpg" name="Kenny" />
      <div className="data">
        <Intro
          name="Jhoan O. Ome Vega"
          description="Computer Engineer passionate about software development and software
                        architecture. I enjoy designing scalable, maintainable, and high-quality
                        software solutions. I am committed to continuous learning,
                        collaboration, and exploring new technologies."
        />
        <div className="skill-list">
          {skills.map((x) => (
            <SkillList data={x} key={x.skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Avatar(props) {
  return <img className="avatar" src={props.photoName} alt={props.name}></img>;
}

function Intro({ name, description }) {
  return (
    <div>
      <h1>{name}</h1>
      <p>{description}</p>
    </div>
  );
}

function SkillList(props) {
  const emoji =
    props.data.level === "advanced"
      ? "😎"
      : props.data.level === "intermediate"
        ? "👍"
        : "🫈";
  return (
    <div className="skill" style={{ backgroundColor: props.data.color }}>
      <p>
        {props.data.skill} {emoji}
      </p>
    </div>
  );
}

export default App;
