import { useState } from 'react'
import NavBar from './components/NavBar.jsx'
import SignUp from './components/SignUp.jsx'
import UserCard from './components/UserCard.jsx'

export default function App() {
  const [latestUser, setLatestUser] = useState(null)

  return (
    <div>
      <NavBar />
      <main className="container" id="home">
        <section className="hero">
          <h1>Welcome 👋</h1>
          <p>
  This demo project is a showcase of my skills, where I’ve built a responsive
  navigation bar, a sign-up form with validation, and a reusable{" "}
  <code>&lt;UserCard /&gt;</code> component. Along with web development, I am
  also passionate about working with AWS Cloud and enjoy building scalable
  solutions on the cloud. I created this project to demonstrate my abilities,
  and I am excited to contribute my skills and enthusiasm to your organization.
</p>

        </section>

        <section className="grid-2">
          <div>
            <h2> Sign-Up</h2>
            <SignUp onSuccess={(user) => setLatestUser(user)} />
          </div>

          <div>
            <h2> Preview UserCard</h2>
            {latestUser ? (
              <UserCard name={latestUser.name} email={latestUser.email} />
            ) : (
              <div className="placeholder-card">Submit the form to preview a UserCard here.</div>
            )}
          </div>
        </section>

        <section id="about">
          <h2>About</h2>
          <p><p>Hello! I am Radha Bhavarlal Khatri from Kirloskarwadi, Sangli. I am pursuing a B.Tech in Computer Science Engineering at ADCET, Ashta, with a CGPA of 9.1. I completed SSC with 97% and HSC with 85% marks.</p>
    <p>Computer Science Engineering student with a solid foundation in web development, cloud computing, and programming. Maintains a strong academic record and has hands-on experience through projects and internships. Actively involved in developer communities and always willing to learn new technologies, solve real-world problems, and contribute to team success. Focused on building practical, innovative tech solutions while continuously improving skills.I am passionate about teaching, graphic design, and Cloud Computing. I also run a YouTube channel to simplify complex academic concepts for juniors and peers. My strengths include being hardworking and challenge-ready.I aim to become a skilled engineer and a contributing citizen. </p>
    

</p>
        </section>

       <section
  id="contact"
  style={{
    margin: "2rem 0",
    padding: "1.5rem",
    borderRadius: "12px",
    background: "#121830",
    color: "#f2f5ff",
  }}
>
  <h2 style={{ marginTop: 0, fontSize: "1.5rem", marginBottom: "1rem" }}>
    📞 Contact
  </h2>

  <p>
    <strong>Phone:</strong>{" "}
    <a
      href="tel:+918379922302"
      style={{ color: "#22d3ee", textDecoration: "none" }}
    >
      +91 83799 22302
    </a>
  </p>

  <p>
    <strong>Email:</strong>{" "}
    <a
      href="mailto:radhakhatri1474@gmail.com"
      style={{ color: "#22d3ee", textDecoration: "none" }}
    >
      radhakhatri1474@gmail.com
    </a>
  </p>

  <p>
    <strong>LinkedIn:</strong>{" "}
    <a
      href="http://www.linkedin.com/in/radha-khatri-9550b0257"
      target="_blank"
      rel="noreferrer"
      style={{ color: "#22d3ee", textDecoration: "none" }}
    >
      linkedin.com/in/radha-khatri
    </a>
  </p>

  <p>
    <strong>GitHub:</strong>{" "}
    <a
      href="https://github.com/RadhaKhatri"
      target="_blank"
      rel="noreferrer"
      style={{ color: "#22d3ee", textDecoration: "none" }}
    >
      github.com/RadhaKhatri
    </a>
  </p>

  <p>
    <strong>YouTube:</strong>{" "}
    <a
      href="https://www.youtube.com/@radhascreativity"
      target="_blank"
      rel="noreferrer"
      style={{ color: "#22d3ee", textDecoration: "none" }}
    >
      @radhascreativity
    </a>
  </p>
</section>


      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Simpler Technologies – Internship Tasks Demo</p>
      </footer>
    </div>
  )
}