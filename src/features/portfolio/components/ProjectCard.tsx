import Image from "next/image";
import type { Project } from "../types";

/**
 * Project case-study card: real screenshot, summary, role aur stack.
 * Live link ho to image/title clickable hain; private project par
 * dead link ki jagah "Private project" badge dikhta hai.
 */
export function ProjectCard({ project }: { project: Project }) {
  const image = project.image ? (
    <Image
      src={project.image}
      alt={project.alt ?? project.title}
      width={840}
      height={480}
      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 560px"
      quality={75}
      style={{ width: "100%", height: "auto", objectFit: "contain", objectPosition: "center" }}
    />
  ) : project.placeholder === "tradein" ? (
    <div className="dashboard-art" role="img" aria-label="Trade-in dashboard illustration">
      <aside aria-hidden="true">
        <b><i />Trade-in</b>
        <span className="active">▦ Overview</span>
        <span>▤ Orders</span>
        <span>◉ Inspections</span>
        <span>£ Payouts</span>
        <span>▥ Reports</span>
        <span>⚙ Settings</span>
      </aside>
      <div className="dashboard-main" aria-hidden="true">
        <div className="dashboard-topbar">
          <strong>Dashboard</strong>
          <span className="dashboard-search">Search orders…</span>
          <span className="dashboard-avatar">II</span>
        </div>
        <div className="dashboard-stats">
          <div><small>Total orders</small><strong>1,248</strong><em className="up">▲ 12.4%</em></div>
          <div><small>Inspected</small><strong>986</strong><em className="up">▲ 8.1%</em></div>
          <div><small>Paid out</small><strong>£84,210</strong><em className="down">▼ 2.3%</em></div>
        </div>
        <div className="dashboard-chart">
          <div className="chart-head"><span>Orders this week</span><em>Last 7 days</em></div>
          <svg viewBox="0 0 360 54" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 13H360M0 27H360M0 40H360" stroke="#e8edf2" strokeWidth=".7" />
            <path d="M0 45 C48 39 66 43 104 31 S170 34 208 20 S296 16 360 7 L360 54 L0 54 Z" fill="rgba(22,163,74,.14)" />
            <path d="M0 45 C48 39 66 43 104 31 S170 34 208 20 S296 16 360 7" fill="none" stroke="#16a34a" strokeWidth="1.8" />
            <circle cx="208" cy="20" r="3" fill="#fff" stroke="#16a34a" strokeWidth="1.8" />
          </svg>
        </div>
        <div className="dashboard-rows">
          <span className="row-head"><b>Device</b><b>Offer</b><b>Status</b></span>
          <span><i className="phone" />iPhone 15 Pro <em>£520</em><mark className="ok">Approved</mark></span>
          <span><i className="phone" />Galaxy S24 <em>£310</em><mark className="warn">Inspection</mark></span>
          <span><i className="phone" />iPad Air <em>£265</em><mark className="ok">Paid</mark></span>
        </div>
      </div>
    </div>
  ) : (
    <div className="dashboard-art lms-art" role="img" aria-label="Learning management system dashboard illustration">
      <aside aria-hidden="true">
        <b><i />LearnHub</b>
        <span className="active">▦ Dashboard</span>
        <span>▤ Courses</span>
        <span>◉ Students</span>
        <span>▥ Lessons</span>
        <span>✓ Quizzes</span>
        <span>⚙ Settings</span>
      </aside>
      <div className="dashboard-main" aria-hidden="true">
        <div className="dashboard-topbar">
          <strong>Learning Dashboard</strong>
          <span className="dashboard-search">Search courses…</span>
          <span className="dashboard-avatar">II</span>
        </div>
        <div className="dashboard-stats">
          <div><small>Students</small><strong>3,482</strong><em className="up">▲ 18.2%</em></div>
          <div><small>Active courses</small><strong>64</strong><em className="up">▲ 6 new</em></div>
          <div><small>Completion</small><strong>78%</strong><em className="up">▲ 4.5%</em></div>
        </div>
        <div className="dashboard-chart">
          <div className="chart-head"><span>Weekly activity</span><em>Last 7 days</em></div>
          <svg viewBox="0 0 360 54" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 13H360M0 27H360M0 40H360" stroke="#e8edf2" strokeWidth=".7" />
            <g fill="#7c3aed">
              <rect x="16" y="30" width="30" height="24" rx="3" opacity=".45" />
              <rect x="66" y="21" width="30" height="33" rx="3" opacity=".6" />
              <rect x="116" y="27" width="30" height="27" rx="3" opacity=".5" />
              <rect x="166" y="13" width="30" height="41" rx="3" opacity=".8" />
              <rect x="216" y="19" width="30" height="35" rx="3" opacity=".65" />
              <rect x="266" y="8" width="30" height="46" rx="3" />
              <rect x="316" y="16" width="30" height="38" rx="3" opacity=".75" />
            </g>
          </svg>
        </div>
        <div className="dashboard-rows course-rows">
          <span><i className="course-dot" />React Fundamentals <span className="progress"><i style={{ width: "82%" }} /></span><em>82%</em></span>
          <span><i className="course-dot" />Next.js in Practice <span className="progress"><i style={{ width: "64%" }} /></span><em>64%</em></span>
          <span><i className="course-dot" />TypeScript Deep Dive <span className="progress"><i style={{ width: "41%" }} /></span><em>41%</em></span>
        </div>
      </div>
    </div>
  );

  return (
    <article className="project-card">
      <div className="project-thumb">
        {project.href ? (
          <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>
            {image}
          </a>
        ) : (
          image
        )}
      </div>
      <div className="project-title">
        <span>{project.category}</span>
        <h3>
          {project.href ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-role">
          <b>Role:</b> {project.role}
        </p>
        <ul className="project-stack" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {project.href ? (
          <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
            View live site ↗
          </a>
        ) : (
          <span className="project-private">Private project</span>
        )}
      </div>
    </article>
  );
}
