
import { CloudSun, MapPin } from "lucide-react";

function Navbar({ unit, onUnitChange }) {
  return (
    <nav className="navbar">
      <div className="brand">
        <CloudSun size={30} />
        <span>SkyCast</span>
      </div>

      <div className="navbar-actions">
        <div className="unit-toggle">
          <button
            type="button"
            className={unit === "C" ? "active" : ""}
            onClick={() => onUnitChange("C")}
          >
            °C
          </button>

          <button
            type="button"
            className={unit === "F" ? "active" : ""}
            onClick={() => onUnitChange("F")}
          >
            °F
          </button>
        </div>

        <div className="navbar-location">
          <MapPin size={16} />
          <span>Weather Dashboard</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
