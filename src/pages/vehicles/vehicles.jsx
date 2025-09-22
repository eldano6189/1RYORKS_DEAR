import { useState, useContext } from "react";
import ContextProvider from "../../context/Context";

import styles from "./vehicles.module.css";
import ListView from "./list-view/listView";
import GridView from "./grid-view/gridView";
import NewVehicleModal from "./new-vehicle-modal/newVehicleModal";

const Vehicles = () => {
  const [view, setView] = useState("list");
  const [modalOpen, setModalOpen] = useState(false);
  const { fakeData } = useContext(ContextProvider);

  const modalOpenHandler = () => {
    setModalOpen(!modalOpen);
  };

  const viewHandler = () => {
    view === "list" ? setView("grid") : setView("list");
  };

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <div>
          <h1>Vehicle dashboard</h1>
          <p>This is where you can see at a glance, the fleet availability</p>
        </div>

        <div>
          <button onClick={viewHandler}>Change View</button>

          <button onClick={modalOpenHandler}>New vehicle</button>
        </div>
      </div>

      <div className={styles.body}>
        {view === "list" ? (
          <ListView data={fakeData} />
        ) : (
          <GridView data={fakeData} />
        )}
      </div>

      {modalOpen && <NewVehicleModal modalOpenHandler={modalOpenHandler} />}
    </div>
  );
};

export default Vehicles;
