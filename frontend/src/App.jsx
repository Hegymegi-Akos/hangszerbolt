import { BrowserRouter as Router, NavLink, Routes, Route } from "react-router-dom";
import { InstrumentListPage } from "./InstrumentListPage";
import { InstrumentSinglePage } from "./InstrumentSinglePage";
import { InstrumentCreatePage } from "./InstrumentCreatePage";
import { InstrumentModPage } from "./InstrumentModPage";
import { InstrumentDelPage } from "./InstrumentDelPage";
import './App.css';

export const App = () => {
  return (
    <Router>
      <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Hangszerbolt</span>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink to={'/'} className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  Hangszerek
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to={'/uj-hangszer'} className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  Új hangszer
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" exact element={<InstrumentListPage />} />
        <Route path="/instruments/:instrumentId" exact element={<InstrumentSinglePage />} />
        <Route path="/uj-hangszer" exact element={<InstrumentCreatePage />} />
        <Route path="/mod-instrument/:instrumentId" exact element={<InstrumentModPage />} />
        <Route path="/del-instrument/:instrumentId" exact element={<InstrumentDelPage />} />
      </Routes>
    </Router>
  );
};