import styles from "./newVehicleForm.module.css";
import { useState } from "react";
import { vehicleOptions } from "../../../../data/vehicleOptions";
import {
  inspectionOptions,
  serviceOptions,
} from "../../../../data/maintenanceOptions";

const NewVehicleForm = ({ modalOpenHandler }) => {
  const [vehicle, setVehicle] = useState({});
  const [services, setServices] = useState([{ option: "", date: "" }]);
  const [inspections, setInspections] = useState([{ option: "", date: "" }]);

  const addService = () =>
    setServices((rows) => [...rows, { option: "", date: "" }]);
  const removeService = (idx) =>
    setServices((rows) => rows.filter((_, i) => i !== idx));

  const addInspection = () =>
    setInspections((rows) => [...rows, { option: "", date: "" }]);
  const removeInspection = (idx) =>
    setInspections((rows) => rows.filter((_, i) => i !== idx));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      vehicle: vehicle,
      services: services,
      inspections: inspections,
    });
    modalOpenHandler(false);
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit}>
      <div className={styles.subheading}>
        <p>Vehicle</p>
      </div>

      <div className={styles.item}>
        <p>VRN</p>
        <input
          required
          type="text"
          onChange={(e) => setVehicle({ ...vehicle, vrn: e.target.value })}
        />
      </div>
      <div className={styles.item}>
        <p>Model</p>
        <select
          required
          onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
        >
          <option value="">Please select...</option>
          {vehicleOptions.map((veh, i) => {
            return (
              <option key={i} value={veh.group}>
                {veh.label}
              </option>
            );
          })}
        </select>
      </div>
      <div className={styles.item}>
        <p>Holding Organisation</p>
        <input
          required
          type="text"
          onChange={(e) =>
            setVehicle({ ...vehicle, holdingOrg: e.target.value })
          }
        />
      </div>

      <div className={styles.subheading} onClick={addService}>
        <p>Service</p>
      </div>
      {services.map((row, i) => {
        return (
          <div key={i} className={styles.item}>
            <select
              required
              value={row.option}
              onChange={(e) => {
                setServices((rows) => {
                  const next = [...rows];
                  next[i] = { ...next[i], option: e.target.value };
                  return next;
                });
              }}
            >
              <option value="">Please select...</option>
              {serviceOptions.map((option, j) => {
                return (
                  <option key={j} value={option}>
                    {option}
                  </option>
                );
              })}
            </select>
            <input
              required
              type="date"
              value={row.date}
              onChange={(e) =>
                setServices((rows) => {
                  const next = [...rows];
                  next[i] = { ...next[i], date: e.target.value };
                  return next;
                })
              }
            />
            <button onClick={() => removeService(i)}>Remove</button>
          </div>
        );
      })}

      <div className={styles.subheading} onClick={addInspection}>
        <p>Inspection</p>
      </div>
      {inspections.map((row, i) => {
        return (
          <div key={i} className={styles.item}>
            <select
              required
              value={row.option}
              onChange={(e) => {
                setInspections((rows) => {
                  const next = [...rows];
                  next[i] = { ...next[i], option: e.target.value };
                  return next;
                });
              }}
            >
              <option value="">Please select...</option>
              {inspectionOptions.map((option, j) => {
                return (
                  <option key={j} value={option}>
                    {option}
                  </option>
                );
              })}
            </select>
            <input
              required
              type="date"
              value={row.date}
              onChange={(e) =>
                setInspections((rows) => {
                  const next = [...rows];
                  next[i] = { ...next[i], date: e.target.value };
                  return next;
                })
              }
            />
            <button onClick={() => removeInspection(i)}>Remove</button>
          </div>
        );
      })}

      <button type="submit">Save</button>
    </form>
  );
};

export default NewVehicleForm;
