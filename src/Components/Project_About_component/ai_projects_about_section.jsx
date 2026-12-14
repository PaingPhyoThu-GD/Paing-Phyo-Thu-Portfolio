import styles from './ai_projects_about.module.css'

import chessClubImg from '../../assets/Project_show_case_img/1.png'
import squareDynastyImg from '../../assets/Project_show_case_img/3.png'
import linkerPortalImg from '../../assets/Project_show_case_img/5.png'
import buddyBotImg from '../../assets/Project_show_case_img/7.png'
import studentRegImg from '../../assets/Project_show_case_img/9.png'
import visionSmartEnergyImg from '../../assets/Project_show_case_img/vision_smart_energy.png'

// Toggle on in a future upgrade once all project detail pages are ready
const ENABLE_PROJECT_DETAIL_LINKS = false

const PROJECT_GALLERY_ITEMS = [
  {
    id: 'university-clubs',
    src: chessClubImg,
    alt: 'University Chess Club frontend website screenshot'
  },
  {
    id: 'square-dynasty',
    src: squareDynastyImg,
    alt: 'Square Dynasty two-player C++ strategy game artwork'
  },
  {
    id: 'linker-job-portal',
    src: linkerPortalImg,
    alt: 'Linker job portal web application screenshot'
  },
  {
    id: 'buddy-bot',
    src: buddyBotImg,
    alt: 'Buddy Bot Prolog AI chatbot project graphic'
  },
  {
    id: 'student-registration',
    src: studentRegImg,
    alt: 'UIT Student Registration System portal screenshot'
  },
  {
    id: 'vision-smart-energy',
    src: visionSmartEnergyImg,
    alt: 'Vision-Based Smart Energy Saving System dashboard preview',
    detailHref: '?project=vision-smart-energy'
  }
]

export function AIProjectsAboutSection() {
  return (
    <section
      id="projects"
      className={styles.sectionWrapper}
      aria-label="Projects Gallery and About Me"
    >
      <div className={styles.twoColumnLayout}>
        {/* Left Column: 2-Column Image-Only Project Grid */}
        <div className={styles.galleryColumn}>
          <div className={styles.galleryFrame}>
            <div className={styles.aboutHeadingRow}>
              <span className={styles.accentBar} aria-hidden="true" />
              <h2 className={styles.sectionHeading}>Projects</h2>
            </div>

            <div className={styles.projectsGrid}>
              {PROJECT_GALLERY_ITEMS.map((item) => (
                <div key={item.id} className={styles.projectCard}>
                  {ENABLE_PROJECT_DETAIL_LINKS && item.detailHref ? (
                    <a
                      href={item.detailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.projectLink}
                      aria-label={`Open details for ${item.alt}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className={styles.projectImage}
                        loading="lazy"
                      />
                    </a>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      className={styles.projectImage}
                      loading="lazy"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Expanded About Me Narrative */}
        <div id="about" className={styles.aboutColumn}>
          <div className={styles.aboutCard}>
            <div className={styles.aboutHeadingRow}>
              <span className={styles.accentBar} aria-hidden="true" />
              <h2 className={styles.aboutTitle}>
                Who am <span className={styles.aboutTitleAccent}>I?</span>
              </h2>
            </div>

            <div className={styles.narrativeBody}>
              <p className={styles.paragraph}>
                My current hands-on experience comes from{' '}
                <span className={styles.highlightTerm}>
                  university-level group software projects and personal projects
                </span>
                , as I do not have real-world production experience yet. Collaborating with
                classmates and experimenting independently have given me a strong foundation in
                turning ideas into structured, working software.
              </p>

              <p className={styles.paragraph}>
                Outside of coursework, I actively spend time studying{' '}
                <span className={styles.highlightTerm}>
                  UI/UX design, software design patterns, algorithms and data structures
                  optimization, and enterprise-level backend development
                </span>
                , alongside reading programming and art/drawing books. I also practice basic 3D
                modeling in Blender, video editing in CapCut, and entry-level game development in
                Godot Engine.
              </p>

              <p className={styles.paragraph}>
                I am ready to apply this dedication and breadth of learning in a{' '}
                <span className={styles.highlightTerm}>software-related internship</span> within a
                supportive team environment where I can grow and contribute. If you would like to
                connect or discuss an opportunity, please reach out through the{' '}
                <a href="#contact" className={styles.contactLink}>
                  Contact
                </a>{' '}
                section.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AIProjectsAboutSection
