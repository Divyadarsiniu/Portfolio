import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const NAV_LINKS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Hackathons",
  "Contact",
];

const SKILLS = [
  {
    name: "Python",
    color: "#3776AB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Flask",
    color: "#a78bfa",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  },
  {
    name: "TensorFlow",
    color: "#FF6F00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  {
    name: "OpenCV",
    color: "#5C3EE8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  },
  {
    name: "React.js",
    color: "#61DAFB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "MySQL",
    color: "#4479A1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "PostgreSQL",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Git & GitHub",
    color: "#F05032",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
];

const PROJECTS = [
  {
    title: "AI Based Sign Language Interpreter",
    highlight: "AI Based",
    desc: "Real-time sign-to-speech and speech-to-sign translation system using deep learning and computer vision.",
    tech: ["Python", "OpenCV", "TensorFlow", "Flask"],
    accent: "#22d3ee",
    github: "https://github.com/Divyadarsiniu/Gestura",
    icon: "🤟",
    gradient:
      "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(34,211,238,0.03))",
  },
  {
    title: "Traffic Pattern Prediction",
    highlight: "Traffic",
    desc: "LSTM-based traffic forecasting system using time-series analysis and data visualization.",
    tech: ["Python", "LSTM", "TensorFlow", "Pandas"],
    accent: "#a78bfa",
    github: "https://github.com/Divyadarsiniu/traffic_pattern_prediction_lstm",
    icon: "🚦",
    gradient:
      "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(167,139,250,0.03))",
  },
   {
    title: "Covid heart Attack risk prediction",
    highlight: "Covid",
    desc: "ML model to predict heart attack risk in COVID-19 patients using clinical data and risk factors.",
    tech: ["Python", "Scikit-learn", "Pandas", "Flask"],
    accent: "#FF6F00",
    github: "https://github.com/Divyadarsiniu/covid_heart_attack_risk_prediction",
    icon: "❤️",
    gradient:
      "linear-gradient(135deg, rgba(255,111,0,0.15), rgba(255,111,0,0.03))",
  },
  {
    title: "Autism Detection Toolkit",
    highlight: "Autism",
    desc: "Annotation toolkit and ML pipeline support system for pediatric autism detection research.",
    tech: ["Python", "MySQL", "Flask", "ML"],
    accent: "#34d399",
    github: "https://github.com/Divyadarsiniu/Annotation_kit",
    icon: "🧠",
    gradient:
      "linear-gradient(135deg, rgba(52,211,153,0.15), rgba(52,211,153,0.03))",
  },
];

const HACKATHONS = [
  {
    title: "Smart India Hackathon",
    year: "2025",
    desc: "Built an AI-powered resume screening for PM narendra modi internship scheme-prototype level.",
    href: "public\sih.jpeg",
  },
  {
    title: "Bug Busters coding contest",
    year: "2024",
    desc: "Participated in the coding contest and solved several algorithmic problems and cleared the level 1.",
    href: "public\WhatsApp Image 2026-05-21 at 5.46.56 PM.jpeg",
  },
  {
    title: "Ultron 8.0-AI Hackathon conductored by IEEE SRM Student assosiaction",
    year: "2025",
    desc: "Got hands on experience in developing and analysing an machine learning inspired E-commerce website .",
    href: "public\Hackathon.pdf",
  },
];

const STATS = [
  { icon: "🎓", value: "9.64", label: "CGPA" },
  { icon: "💻", value: "10+", label: "Projects" },
  { icon: "🏆", value: "2+", label: "Hackathons" },
  { icon: "💼", value: "1", label: "Internship" },
];

function HeroViz() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
    }));

    let animationFrame;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34,211,238,0.7)";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;
      });

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSend = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    try {
      await emailjs.send(
        "service_89kn7yn",
        "template_b7y3npj",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "wsCIDc4aBhfrDiR11"
      );

      setSent(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => setSent(false), 3000);
    } catch (error) {
      console.error(error);
      alert("Failed to send message");
    }
  };

  const scrollTo = (id) => {
    setActiveNav(id);

    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        background: "#04050f",
        color: "#e2e8f0",
        fontFamily: "'Rajdhani','Barlow',sans-serif",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Barlow:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        html{
          scroll-behavior:smooth;
        }

        .nav-link{
          cursor:pointer;
          color:#94a3b8;
          transition:0.3s;
          font-size:14px;
        }

        .nav-link:hover{
          color:#22d3ee;
        }

        .btn-primary{
          background:linear-gradient(135deg,#22d3ee,#a78bfa);
          border:none;
          padding:14px 28px;
          color:white;
          border-radius:10px;
          cursor:pointer;
          font-weight:700;
          transition:0.3s;
        }

        .btn-primary:hover{
          transform:translateY(-3px);
        }

        .btn-outline{
          border:1px solid rgba(34,211,238,0.4);
          background:transparent;
          color:white;
          padding:14px 28px;
          border-radius:10px;
          cursor:pointer;
        }

        .skill-card{
          background:rgba(255,255,255,0.03);
          border:1px solid rgba(34,211,238,0.1);
          border-radius:16px;
          padding:20px;
          text-align:center;
        }

        .project-card{
          background:rgba(255,255,255,0.03);
          border-radius:20px;
          overflow:hidden;
          border:1px solid rgba(34,211,238,0.1);
        }

        .form-input{
          width:100%;
          padding:14px;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(34,211,238,0.15);
          border-radius:10px;
          color:white;
          outline:none;
        }
      `}</style>

      {/* NAVBAR */}

      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
          background: scrolled ? "rgba(4,5,15,0.95)" : "transparent",
          backdropFilter: "blur(10px)",
          borderBottom: scrolled
            ? "1px solid rgba(34,211,238,0.1)"
            : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "20px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1
            style={{
              color: "#22d3ee",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            DD
          </h1>

          <div
            style={{
              display: "flex",
              gap: 28,
            }}
          >
            {NAV_LINKS.map((link) => (
              <span
                key={link}
                className="nav-link"
                onClick={() => scrollTo(link)}
              >
                {link}
              </span>
            ))}
          </div>

          <a href="public\resume.pdf" download="Divya_Darsini_Resume.pdf">
            <button className="btn-outline">
              DOWNLOAD RESUME ↓
            </button>
          </a>
        </div>
      </nav>

      {/* HERO */}

<section
  id="home"
  style={{
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    position: "relative",
  }}
>
  <div
    style={{
      position: "absolute",
      inset: 0,
    }}
  >
    <HeroViz />
  </div>

  <div
    style={{
      maxWidth: 1280,
      margin: "0 auto",
      padding: "0 80px",
      position: "relative",
      zIndex: 2,
    }}
  >
    <p
      style={{
        color: "#a78bfa",
        marginBottom: 12,
        fontSize: 18,
      }}
    >
      Hello, I'm
    </p>

    <h1
      style={{
        fontSize: 82,
        lineHeight: 1,
        marginBottom: 20,
        fontWeight: "700",
      }}
    >
      <span style={{ color: "#ffffff" }}>
        DIVYA
      </span>

      <br />

      <span
        style={{
          background:
            "linear-gradient(90deg,#22d3ee,#a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        DARSINI U
      </span>
    </h1>

    <p
      style={{
        color: "#94a3b8",
        fontSize: 18,
        marginBottom: 30,
        lineHeight: 1.8,
        maxWidth: 700,
      }}
    >
      Python Developer | AI/ML Engineer | Flask API Developer |
      Data Engineer
    </p>

    {/* BUTTONS */}

    <div
      style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      <button
        className="btn-primary"
        onClick={() => scrollTo("Projects")}
      >
        EXPLORE MY WORK
      </button>

      <button
        className="btn-outline"
        onClick={() => scrollTo("Contact")}
      >
        CONTACT ME
      </button>
    </div>

    {/* SOCIAL LINKS */}

    <div
      style={{
        display: "flex",
        gap: 20,
        marginTop: 35,
        flexWrap: "wrap",
      }}
    >
      <a
        href="https://github.com/Divyadarsiniu"
        target="_blank"
        rel="noreferrer"
        style={{
          color: "#22d3ee",
          fontSize: 18,
          textDecoration: "none",
          fontWeight: "600",
          border: "1px solid rgba(34,211,238,0.4)",
          padding: "12px 22px",
          borderRadius: 12,
          transition: "0.3s",
        }}
      >
        GitHub ↗
      </a>

      <a
  href="https://www.linkedin.com/in/divya-darsini-u-832b602ab/"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    color: "#a78bfa",
    fontSize: 18,
    textDecoration: "none",
    fontWeight: "600",
    border: "1px solid rgba(167,139,250,0.4)",
    padding: "12px 22px",
    borderRadius: 12,
    transition: "0.3s",
  }}
>
  LinkedIn ↗
</a>
    </div>
  </div>
</section>

{/* ABOUT */}

<section
  id="about"
  style={{
    padding: "100px 80px",
  }}
>
  <div
    style={{
      maxWidth: 1280,
      margin: "0 auto",
    }}
  >
    <h2
      style={{
        fontSize: 42,
        marginBottom: 30,
        color: "#22d3ee",
      }}
    >
      About Me
    </h2>

    <p
      style={{
        color: "#94a3b8",
        lineHeight: 2,
        fontSize: 16,
      }}
    >
      I am a Computer Science Engineering student at SRM Institute
      of Science and Technology with strong interests in AI/ML,
      backend development, computer vision, and intelligent systems.
    </p>
  </div>
</section>

      {/* SKILLS */}

      <section
        id="skills"
        style={{
          padding: "100px 80px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: 42,
              marginBottom: 40,
              color: "#22d3ee",
            }}
          >
            Skills
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
              gap: 20,
            }}
          >
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="skill-card"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  width={40}
                  height={40}
                />

                <p
                  style={{
                    marginTop: 12,
                  }}
                >
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}

      <section
        id="projects"
        style={{
          padding: "100px 80px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: 42,
              marginBottom: 40,
              color: "#22d3ee",
            }}
          >
            Projects
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: 24,
            }}
          >
            {PROJECTS.map((p) => (
              <div
                key={p.title}
                className="project-card"
              >
                <div
                  style={{
                    background: p.gradient,
                    padding: 40,
                    textAlign: "center",
                    fontSize: 60,
                  }}
                >
                  {p.icon}
                </div>

                <div
                  style={{
                    padding: 24,
                  }}
                >
                  <h3
                    style={{
                      marginBottom: 12,
                      color: p.accent,
                    }}
                  >
                    {p.title}
                  </h3>

                  <p
                    style={{
                      color: "#94a3b8",
                      lineHeight: 1.8,
                      marginBottom: 20,
                    }}
                  >
                    {p.desc}
                  </p>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "#22d3ee",
                      textDecoration: "none",
                    }}
                  >
                    View on GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HACKATHONS */}

      <section
        id="hackathons"
        style={{
          padding: "100px 80px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: 42,
              marginBottom: 40,
              color: "#22d3ee",
            }}
          >
            Hackathons Participated
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: 20,
            }}
          >
            {HACKATHONS.map((hack, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(34,211,238,0.1)",
                  borderRadius: 20,
                  padding: 24,
                }}
              >
                <h3
                  style={{
                    color: "#22d3ee",
                    marginBottom: 12,
                  }}
                >
                  {hack.title}
                </h3>

                <p
                  style={{
                    color: "#a78bfa",
                    marginBottom: 12,
                  }}
                >
                  {hack.year}
                </p>

                <p
                  style={{
                    color: "#94a3b8",
                    lineHeight: 1.8,
                  }}
                >
                  {hack.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}

      <section
        style={{
          padding: "60px 80px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: 20,
          }}
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(34,211,238,0.1)",
                borderRadius: 20,
                padding: 30,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  marginBottom: 12,
                }}
              >
                {s.icon}
              </div>

              <h3
                style={{
                  color: "#22d3ee",
                  fontSize: 32,
                }}
              >
                {s.value}
              </h3>

              <p
                style={{
                  color: "#94a3b8",
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        style={{
          padding: "100px 80px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: 42,
              marginBottom: 20,
              color: "#22d3ee",
            }}
          >
            Contact Me
          </h2>
         
          <p
            style={{
              color: "#94a3b8",
              marginBottom: 40,
            }}
          >
            Let's work together on exciting AI and development projects.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginBottom: 20,
            }}
          >
            <input
              className="form-input"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />

            <input
              className="form-input"
              placeholder="Your Email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />
          </div>

          <textarea
            className="form-input"
            rows={6}
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) =>
              setFormData({
                ...formData,
                message: e.target.value,
              })
            }
            style={{
              marginBottom: 20,
            }}
          />

          <button
            className="btn-primary"
            style={{
              width: "100%",
            }}
            onClick={handleSend}
          >
            {sent ? "✓ MESSAGE SENT!" : "SEND MESSAGE ✈"}
          </button>
        </div>
      </section>

      {/* FOOTER */}

      <footer
        style={{
          borderTop: "1px solid rgba(34,211,238,0.1)",
          padding: 30,
          textAlign: "center",
          color: "#64748b",
        }}
      >
        © 2026 Divya Darsini U. All rights reserved.
      </footer>
    </div>
  );
}