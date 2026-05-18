import { NavLink } from 'react-router-dom';

const navClass = ({ isActive }) =>
  `site-header__link${isActive ? ' site-header__link--active' : ''}`;

export default function SiteHeader() {
  return (
    <header className="site-header" role="banner">
      <div className="site-header__inner">
        <NavLink to="/en/see-tonight" end className="site-header__logo-link">
          <img src="/logo.svg" alt="See in the Sky" className="site-header__logo" width="576" height="144" />
        </NavLink>
        <nav className="site-header__nav" aria-label="Primary">
          <NavLink to="/en/see-tonight" className={navClass}>
            Tonight
          </NavLink>
          <NavLink to="/en/jupiter" className={navClass}>
            Jupiter
          </NavLink>
          <NavLink to="/en/saturn" className={navClass}>
            Saturn
          </NavLink>
          <NavLink to="/en/about" className={navClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
