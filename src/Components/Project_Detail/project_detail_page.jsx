import PropTypes from 'prop-types'
import styles from './project_detail_page.module.css'
import visionSmartEnergyImg from '../../assets/Project_show_case_img/vision_smart_energy.png'

const GITHUB_URL =
  'https://github.com/MinnThikeTunn/Vision-based-Smart-Energy-saving-system'

const BENCHMARKS = [
  { value: '98.4%', label: 'Occupancy Accuracy' },
  { value: '34.2%', label: 'Weekly kWh Saved' },
  { value: '19 / 19', label: 'Pytest Suite Passing' }
]

const TECH_TAGS = [
  'YOLOv8',
  'Centroid Tracking',
  'FastAPI',
  'WebSockets',
  'Prometheus',
  'Python',
  'ONNX'
]

const KEY_FEATURES = [
  {
    title: 'Vision Inference & Multi-Object Tracking',
    description:
      'Decouples real-time YOLOv8 person detection from video ingestion and pairs it with a CentroidTracker to preserve occupant IDs across transient frame drops.'
  },
  {
    title: 'Spatial ROI Matrix & Zone Mapping',
    description:
      'Divides rooms into visual spatial zones (Zone A: Desk and Zone B: Transit) so specific appliance relays respond directly to where occupants are located.'
  },
  {
    title: 'Occupancy State Machine & Debounce',
    description:
      'Uses a configurable Persistence Window to absorb brief camera flickers and independent per-device shutdown timeouts before cutting power.'
  },
  {
    title: 'Real-Time Energy ROI Analytics',
    description:
      'Calculates cumulative energy saved (kWh), cost savings ($), and prevented CO2e emissions (kg) continuously against an Always-ON baseline.'
  },
  {
    title: 'Privacy-First Architecture',
    description:
      'Enforces Zero Frame Retention, supports a Headless Automation Mode that disables video feeds, and applies real-time Canvas Gaussian blurring for anonymization.'
  },
  {
    title: 'Device Simulation & Observability',
    description:
      'Models realistic 300ms async latency, 0% → 100% power ramp curves, Prometheus metrics at /metrics, and weekly CSV facilities reports via /api/reports/download.'
  }
]

const ARCHITECTURE_STAGES = [
  {
    phase: 'Phases 0 – 3',
    name: 'Proof & Privacy',
    detail:
      'Decoupled frame capture, zero frame retention, headless automation mode, and canvas anonymization.'
  },
  {
    phase: 'Phases 4 – 5',
    name: 'Spatial CV & ROI',
    detail:
      'YOLOv8 person detection, CentroidTracker IDs, Zone A/B device matrix, and real-time kWh/CO2e analytics.'
  },
  {
    phase: 'Phases 6 – 8',
    name: 'Edge & Predictive',
    detail:
      'ONNX model export acceleration, time-series occupancy forecasting, and BaseDeviceController hardware adapters.'
  }
]

export function ProjectDetailPage({ portfolioHomeHref }) {
  const backHref = portfolioHomeHref || window.location.pathname

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.topBar}>
        <a href={backHref} className={styles.backLink}>
          ← Back to Portfolio
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubBtn}
        >
          View on GitHub ↗
        </a>
      </header>

      <main className={styles.mainContent}>
        {/* Hero Section with Project Image */}
        <section className={styles.heroSection} aria-label="Project Hero">
          <div className={styles.heroText}>
            <span className={styles.versionBadge}>Version 2.0 • Computer Vision & IoT</span>
            <h1 className={styles.heroTitle}>
              Vision-Based Smart Energy Saving System
            </h1>
            <p className={styles.heroSummary}>
              A real-time, vision-assisted room occupancy detection, spatial intelligence, and
              automated energy-saving platform. It detects who is in a room with YOLOv8 and
              intelligently powers down unused appliances while protecting occupant privacy.
            </p>

            <div className={styles.metricsRow}>
              {BENCHMARKS.map((item) => (
                <div key={item.label} className={styles.metricCard}>
                  <span className={styles.metricValue}>{item.value}</span>
                  <span className={styles.metricLabel}>{item.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.tagList} aria-label="Technologies used">
              {TECH_TAGS.map((tag) => (
                <span key={tag} className={styles.techTag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.heroImageFrame}>
            <img
              src={visionSmartEnergyImg}
              alt="Vision Smart Energy Control Center dashboard preview"
              className={styles.heroImage}
            />
          </div>
        </section>

        {/* Key Features */}
        <section className={styles.sectionBlock} aria-label="Key Features">
          <div className={styles.sectionHeader}>
            <span className={styles.accentBar} aria-hidden="true" />
            <h2 className={styles.sectionTitle}>Key Features</h2>
          </div>

          <div className={styles.featuresGrid}>
            {KEY_FEATURES.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* System Architecture & Hardware Extensibility */}
        <section className={styles.sectionBlock} aria-label="System Architecture">
          <div className={styles.sectionHeader}>
            <span className={styles.accentBar} aria-hidden="true" />
            <h2 className={styles.sectionTitle}>System Architecture</h2>
          </div>

          <div className={styles.pipelineGrid}>
            {ARCHITECTURE_STAGES.map((stage) => (
              <div key={stage.phase} className={styles.stageCard}>
                <span className={styles.stagePhase}>{stage.phase}</span>
                <h3 className={styles.stageName}>{stage.name}</h3>
                <p className={styles.stageDetail}>{stage.detail}</p>
              </div>
            ))}
          </div>

          <div className={styles.hardwareCard}>
            <h3 className={styles.hardwareTitle}>
              Hardware Adapters (BaseDeviceController)
            </h3>
            <p className={styles.hardwareDesc}>
              Built for physical deployment with smart plugs, Home Assistant relays, or MQTT
              microcontrollers by subclassing <code>BaseDeviceController</code>, overriding{' '}
              <code>set_device_state(device_id, state)</code>, and wiring the adapter into{' '}
              <code>ws_router.py</code>.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

ProjectDetailPage.propTypes = {
  portfolioHomeHref: PropTypes.string
}

export default ProjectDetailPage
