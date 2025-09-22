import styles from "./listView.module.css";
import { Link } from "react-router";

import LandroverIcon from "../../../assets/svgs/vehicles/landroverIcon";
const ListView = ({ data }) => {
  const headers = [
    "",
    "VRN",
    "L3 Desc",
    "Holding Org",
    "State",
    "Next Inspection",
    "Next Service",
    "",
  ];

  return (
    <ul className={styles.container}>
      <li>
        {headers.map((header, i) => {
          return (
            <div key={i}>
              <p>{header}</p>
            </div>
          );
        })}
      </li>
      {data.vehicles.map((veh, i) => {
        return (
          <li key={i}>
            <div>
              <LandroverIcon />
            </div>
            <div>
              <p>{veh.vrn}</p>
            </div>
            <div>
              <p>{veh.model}</p>
            </div>
            <div>
              <p>{veh.holdingOrg}</p>
            </div>
            <div>
              <p>FULLY FIT</p>
            </div>
            <div>
              <p>20/10/2025</p>
            </div>
            <div>
              <p>18/10/2025</p>
            </div>
            <div>
              <Link to="/">Icon link here</Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ListView;
