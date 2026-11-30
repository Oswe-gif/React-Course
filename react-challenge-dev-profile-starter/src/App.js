import "./App.css";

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
          <SkillList skill="Java 😀​" color="blue" />
          <SkillList skill="C# 🤑​" color="yellow" />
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
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <p>{props.skill}</p>
    </div>
  );
}

export default App;
