import { useState, useEffect } from "react";
import axios from "../api/api";
import { useTheme } from "../context/ThemeContext";

const DriverSelect = ({ setDriverId }) => {
  const [drivers, setDrivers] = useState([]);
  const [selected, setSelected] = useState("");

  const { darkMode } = useTheme();

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const res = await axios.get("/drivers");
      const available = res.data.filter((d) => d.available === true);
      setDrivers(available);
    } catch (err) {
      console.error("Driver fetch error:", err);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSelected(value);
    setDriverId(value);
  };

  return (
    <div
      style={{
        ...styles.container,
        color: darkMode ? "#fff" : "#000"
      }}
    >
      <label style={styles.label}>Select Driver</label>

      <select
        value={selected}
        onChange={handleChange}
        style={{
          ...styles.select,
          background: darkMode ? "#333" : "#fff",
          color: darkMode ? "#fff" : "#000",
          border: darkMode ? "1px solid #555" : styles.select.border
        }}
      >
        <option value="">-- Choose Driver --</option>

        {drivers.map((driver) => (
          <option key={driver._id} value={driver._id}>
            {driver.name} ({driver.phone})
          </option>
        ))}
      </select>

      {drivers.length === 0 && (
        <p
          style={{
            ...styles.empty,
            color: darkMode ? "#bbb" : styles.empty.color
          }}
        >
          No drivers available
        </p>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  label: {
    fontSize: "14px",
    fontWeight: "bold"
  },
  select: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    background: "#fff"
  },
  empty: {
    textAlign: "center",
    color: "#666"
  }
};

export default DriverSelect;