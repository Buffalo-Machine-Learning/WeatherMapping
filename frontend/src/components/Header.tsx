import { CloudSun, ArrowLeft } from "lucide-react";

const COMPANY_NAME = "Buffalo Machine Learning";

const COMPANY_URL =
  "https://buffalo-machine-learning.github.io/";

const LOGO = `${import.meta.env.BASE_URL}logo.png`;

export default function Header({ mode }) {
  const statusLabels = {
    connecting: "Connecting",
    fake: "Fake mode",
    live: "Live mode"
  };

  return (
    <>
      <header className="company-header">
        <a href={COMPANY_URL} className="company-brand">
          <img
            src={LOGO}
            alt="Buffalo Machine Learning logo"
            className="company-logo"
          />

          <span>{COMPANY_NAME}</span>
        </a>

        <nav className="company-nav">
          <a
            href={`${COMPANY_URL}#services`}
            className="company-nav-link"
          >
            Services
          </a>

          <a
            href={`${COMPANY_URL}#projects`}
            className="company-nav-link"
          >
            Projects
          </a>

          <a
            href={`${COMPANY_URL}#contact`}
            className="company-nav-link"
          >
            Contact
          </a>

          <a href={COMPANY_URL} className="back-link">
            <ArrowLeft size={16} />
            Main Website
          </a>
        </nav>
      </header>

      <header className="header">
        <div className="brand">
          <CloudSun size={30} />

          <div>
            <h1>WeatherMapping</h1>
            <span>Weather intelligence platform</span>
          </div>
        </div>

        <div className={`header-status ${mode}`}>
          <span className="status-dot" />
          {statusLabels[mode]}
        </div>
      </header>
    </>
  );
}