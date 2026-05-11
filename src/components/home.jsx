import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HalfGraph from "./progressgraph";
import Timer from "./timer";
const data = [
  { day: "S", value: 0, active: false },
  { day: "M", value: 65, active: true },
  { day: "T", value: 74, active: true },
  { day: "W", value: 100, active: true },
  { day: "T", value: 0, active: false },
  { day: "F", value: 0, active: false },
  { day: "S", value: 0, active: false },
];
function getGreenShade(value) {
  // Clamp value to 60-100 for better visual contrast
  const min = 60;
  const max = 100;
  const percent = (value - min) / (max - min);

  const light = { r: 183, g: 201, b: 163 };
  const dark = { r: 85, g: 107, b: 47 };

  const r = Math.round(light.r - percent * (light.r - dark.r));
  const g = Math.round(light.g - percent * (light.g - dark.g));
  const b = Math.round(light.b - percent * (light.b - dark.b));

  return `rgb(${r}, ${g}, ${b})`;
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [projectStatus, setProjectStatus] = useState("pending");
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleUpdateState = (id, newStatus) => {
    const updated = projects.map((project) =>
      project.id === id ? { ...project, projectStatus: newStatus } : project
    );
    setProjects(updated);
  };

  useEffect(() => {
    const saved = localStorage.getItem("projects");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setProjects(parsed);
        } else {
          throw new Error("Saved data is not an array");
        }
      } catch (e) {
        console.error("Error parsing saved projects", e);
        localStorage.removeItem("projects");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = (event) => {
    event.preventDefault();
    console.log("project added", projectName);
    if (!projectName.trim()) {
      alert("please enter valid values");
      return;
    }
    const newProject = {
      id: Date.now(),
      projectName: projectName,
      projectStatus: projectStatus,
    };
    setProjects([...projects, newProject]);
    setSuccess(true);
    setProjectName("");
    setProjectStatus("pending");
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
    setShowForm(false);
    navigate("/");
  };

  const total = projects.length;
  const complete = projects.filter((p) => p.projectStatus === "ended").length;
  const inProgress = projects.filter(
    (p) => p.projectStatus === "inProgress"
  ).length;
  const pending = projects.filter((p) => p.projectStatus === "pending").length;
  const Progress = total > 0 ? Math.round((complete.length / total) * 100) : 0;

  return (
    <>
      <section id="main-hero">
        <div className={`vertical-nav ${menuOpen ? "open" : ""}`}>
          <div className="logo">
            <img src="/images/logo.png" width={70} height={20}></img>
            <h3>Donezo</h3>
          </div>
          <li className="cross-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <i className="fas fa-times"></i>
          </li>
          <div className="new-lists">
            <p>MENU</p>
            <div className="arc-list">
              <i className="fa-regular fa-compass"></i>
              <a>
                <h5>Dashboard</h5>
              </a>
            </div>

            <div className="arc-list">
              <i className="fa-regular fa-square-check"></i>
              <a>
                <h5>Tasks</h5>
              </a>
            </div>

            <div className="arc-list">
              <i className="fa-regular fa-calendar-days"></i>
              <h5>Calendar</h5>
            </div>

            <div className="arc-list">
              <i className="fa-regular fa-chart-bar"></i>
              <h5>Analytics</h5>
            </div>

            <div className="arc-list">
              <i className="fa-regular fa-user"></i>
              <h5>Team</h5>
            </div>
          </div>

          <div className="new-lists">
            <p>GENERAL</p>
            <div className="arc-list">
              <i className="fa-solid fa-gear outline-icon"></i>
              <h5>Settings</h5>
            </div>

            <div className="arc-list">
              <i className="fa-regular fa-circle-question"></i>
              <h5>Help</h5>
            </div>

            <div className="arc-list">
              <i className="fa-regular fa-circle-right"></i>
              <h5>Logout</h5>
            </div>
          </div>
          <div className="Download-app">
            <div>
              <h3>
                <span>Download</span> Our Mobile App
              </h3>
              <p>Get easy in another way</p>
            </div>
            <a href="" className="btn-cls btn-download">
              Download
            </a>
          </div>
        </div>

        <div className="Big-hero-sec">
          <div className="search-div">
            <div className="input-search">
              <i className="fa fa-search"></i>
              <input
                type="text"
                placeholder="Search Task"
                className="input-class"
              ></input>
            </div>

            <div className="sml-icons">
              <div className="icon">
                <i className="fa-regular fa-envelope"></i>
              </div>
              <div className="icon">
                <i className="fa-regular fa-bell"></i>
              </div>
              <div className="profile-icon">
                <div className="icon">
                  <img src="/images/team2.jpg" width={20} height={20}></img>
                </div>
                <div className="email-name">
                  <h4>Toktok Michael</h4>
                  <p>tmichael20@gmail.com</p>
                </div>
                <div
                  className="hamburger"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  ☰
                </div>
              </div>
            </div>
          </div>

          <div className="Hero-sec">
            <div className="dash-heading">
              {showForm ? (
                <div>
                  <div className="Dashboard-Form">
                    <h1>Add your Project Here</h1>
                    <form onSubmit={handleAddProject} className="sub-form">
                      <input
                        type="text"
                        placeholder="Enter Projects Name"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                      />

                      <select
                        value={projectStatus}
                        onChange={(e) => setProjectStatus(e.target.value)}
                      >
                        <option value={"pending"}>Pending</option>
                        <option value={"ended"}>Ended</option>
                        <option value={"inProgress"}>In Progress</option>
                      </select>
                      <button type="submit" className="btn-cls">
                        Add Project
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="sub-header">
                    <h2>Dashboard</h2>
                    <p>Plan,priortize and accomplish your tasks with ease</p>
                    {projects.length === 0 ? (
                      <p style={{ margin: "3px" }}>Add a project please</p>
                    ) : (
                      projects.map((project) => (
                        <div
                          key={project.id}
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            margin: "5px",
                          }}
                        >
                          <ol
                            style={{ paddingLeft: "1.2rem", fontSize: "9px" }}
                          >
                            <li>
                              <h2
                                style={{ color: "#026da9", fontSize: "12px" }}
                              >
                                {project.projectName}
                              </h2>

                              <select
                                value={project.projectStatus}
                                onChange={(e) =>
                                  handleUpdateState(project.id, e.target.value)
                                }
                                style={{
                                  fontSize: "11px",
                                  padding: "5px",
                                  width: "70px",
                                  borderRadius: "10px",
                                }}
                              >
                                <option value={"pending"}>pending</option>
                                <option value={"inProgress"}>inprogress</option>
                                <option value={"ended"}>completed</option>
                              </select>
                            </li>
                          </ol>
                        </div>
                      ))
                    )}
                  </div>
                  <div className={`header-btn ${showForm ? "hidenow" : ""}`}>
                    <a
                      className="btn-cls"
                      onClick={() => {
                        setShowForm(true);
                      }}
                    >
                      {" "}
                      + Add project
                    </a>
                    <a className="btn-cls white">Import Data</a>
                  </div>
                </div>
              )}
            </div>

            <div className="item-cards">
              <div className="item-card green">
                <div className="card-div">
                  <h3 className=" card-headings white-heading">
                    Total Projects
                  </h3>
                  <a className="round-btn">
                    <i className="fas fa-arrow-right tilted-arrow"></i>
                  </a>
                </div>
                <h1 className="white-heading">{total}</h1>
                <p>Increased from last month</p>
              </div>

              <div className="item-card">
                <div className="card-div">
                  <h3 className="card-headings">Ended Projects</h3>
                  <a className="round-btn round-blk">
                    <i className="fas fa-arrow-right tilted-arrow"></i>
                  </a>
                </div>
                <h1>{complete}</h1>
                <p>Increased from last month</p>
              </div>

              <div className="item-card">
                <div className="card-div">
                  <h3 className="card-headings">Running Projects</h3>
                  <a className="round-btn round-blk">
                    <i className="fas fa-arrow-right tilted-arrow"></i>
                  </a>
                </div>
                <h1>{inProgress}</h1>
                <p>Increased from last month</p>
              </div>

              <div className="item-card">
                <div className="card-div">
                  <h3 className="card-headings">Pending Project</h3>
                  <a className="round-btn round-blk">
                    <i className="fas fa-arrow-right tilted-arrow"></i>
                  </a>
                </div>
                <h1>{pending}</h1>
                <p>On Discuss</p>
              </div>
            </div>

            <div className="projects-reminder">
              <div className="parent-graph">
                <h3 className="card-headings">Project Analytics</h3>
                <div className="project-graph">
                  {data.map((item, index) => {
                    const dynamicStyle = item.active
                      ? { backgroundColor: getGreenShade(item.value) }
                      : {};

                    return (
                      <div className="bar-group" key={index}>
                        <div
                          id="bar-id"
                          className={`bar bars-width ${
                            item.active ? "active" : "inactive"
                          }`}
                          style={{
                            height: `${item.active ? item.value : 150}px`,
                            width: "35px",
                            ...dynamicStyle,
                          }}
                        >
                          {item.active && (
                            <div className="tooltip">{item.value}%</div>
                          )}
                        </div>
                        <div className="label">{item.day}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="item-card">
                <div className="card-div">
                  <h3 className="card-headings">Reminders</h3>
                </div>

                <h4>Meeting with Arc Company</h4>
                <h6>Time:02:00pm - 04:00pm</h6>
                <a className="btn-cls">Start Meeting</a>
              </div>

              <div className="item-card">
                <div className="card-div">
                  <h3 className="card-headings">Running Projects</h3>
                  <a className="btn-cls white small-btn">
                    <span>+</span>
                    <span>New</span>
                  </a>
                </div>
                <div className="project-list">
                  <div className="list-line">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jira.svg"
                      alt="Jira"
                      width="15"
                      height="15"
                    />

                    <div>
                      <h5>Develop API Endpoints</h5>
                      <p>Due date:Nov 26 2024</p>
                    </div>
                  </div>
                </div>

                <div className="project-list">
                  <div className="list-line">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/slack.svg"
                      alt="Workday"
                      width="15"
                      height="15"
                    />

                    <div>
                      <h5>Onbarding Flow</h5>
                      <p>Due date:Nov 28 2024</p>
                    </div>
                  </div>
                </div>

                <div className="project-list">
                  <div className="list-line">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/asana.svg"
                      alt="Slack"
                      width="15"
                      height="15"
                    />

                    <div>
                      <h5>Build Dashboard</h5>
                      <p>Due date:Nov 30 2024</p>
                    </div>
                  </div>
                </div>

                <div className="project-list">
                  <div className="list-line">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/clickup.svg"
                      alt="Slack"
                      width="15"
                      height="15"
                    />
                    <div>
                      <h5>Optimize Page Load</h5>
                      <p>Due date:Dec 05 2024</p>
                    </div>
                  </div>
                </div>

                <div className="project-list">
                  <div className="list-line">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/miro.svg"
                      alt="Microsoft Loop"
                      width="15"
                      height="15"
                    />

                    <div>
                      <h5>Cross-Browser Testing</h5>
                      <p>Due date:Dec 06 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="ProgressReports">
              <div className="item-card">
                <div className="card-div">
                  <h3 className="card-headings">Team Collaboration</h3>
                  <a className="btn-cls white small-btn">
                    <span>+</span>
                    <span>Add Member</span>
                  </a>
                </div>

                <div className="Fearless">
                  <div className="pro-project-list">
                    <div className="project-list">
                      <div className="list-line">
                        <img
                          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jira.svg"
                          alt="Jira"
                          width="15"
                          height="15"
                        />

                        <div>
                          <h5>Alexendara Deff</h5>
                          <p>
                            Working on <b>GitHub Project Repository</b>
                          </p>
                        </div>
                      </div>
                    </div>
                    <p>Completed</p>
                  </div>
                  <div className="pro-project-list">
                    <div className="project-list">
                      <div className="list-line">
                        <img
                          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/slack.svg"
                          alt="Workday"
                          width="15"
                          height="15"
                        />

                        <div>
                          <h5>Edwin Adenike</h5>
                          <p>
                            Working on{" "}
                            <b>Integerate User Authentication System </b>
                          </p>
                        </div>
                      </div>
                    </div>
                    <p>In Progress</p>
                  </div>
                  <div className="pro-project-list">
                    <div className="project-list">
                      <div className="list-line">
                        <img
                          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/asana.svg"
                          alt="Slack"
                          width="15"
                          height="15"
                        />

                        <div>
                          <h5>Issac Newton</h5>
                          <p>
                            Working on{" "}
                            <b>Develop Search and Filter Functionality</b>
                          </p>
                        </div>
                      </div>
                    </div>
                    <p>Pending</p>
                  </div>

                  <div className="pro-project-list">
                    <div className="project-list">
                      <div className="list-line">
                        <img
                          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/clickup.svg"
                          alt="Slack"
                          width="15"
                          height="15"
                        />
                        <div>
                          <h5>David Oshodi</h5>
                          <p>
                            Working on <b>Responsive Layout For HomePage</b>
                          </p>
                        </div>
                      </div>
                    </div>
                    <p>InProgress</p>
                  </div>
                </div>
              </div>

              <div className="item-card">
                <h3 className="card-headings">Project Progress</h3>
                <HalfGraph
                  // total={3}
                  // complete={1}
                  // inProgress={1}
                  // pending={1}
                  total={projects.length}
                  complete={
                    projects.filter((p) => p.projectStatus === "ended").length
                  }
                  inProgress={
                    projects.filter((p) => p.projectStatus === "inProgress")
                      .length
                  }
                  pending={
                    projects.filter((p) => p.projectStatus === "pending").length
                  }
                />
              </div>

              <div className="time-tracker">
                <Timer />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
