import CloseIcon from "../../../assets/svgs/closeIcon";
import NewVehicleForm from "./new-vehicle-form/newVehicleForm";
import styles from "./newVehicleModal.module.css";

const NewVehicleModal = ({ modalOpenHandler }) => {
  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <div>
          <button onClick={modalOpenHandler}>
            <CloseIcon />
          </button>
        </div>
        <div>
          <p>Create new vehicle</p>
        </div>
        <div>
          <NewVehicleForm modalOpenHandler={modalOpenHandler} />
        </div>
      </div>
    </div>
  );
};

export default NewVehicleModal;
