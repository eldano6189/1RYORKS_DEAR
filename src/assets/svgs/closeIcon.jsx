const CloseIcon = () => {
  const styles = {
    width: "1.5rem",
    height: "1.5rem",
    cursor: "pointer",
    color: "black",
  };

  return (
    <svg
      style={styles}
      viewBox="0 0 86 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M42.999 28.8574L71.2842 0.573242L85.4268 14.7158L57.1416 43L84.8525 70.7109L70.7109 84.8525L43 57.1416L14.7158 85.4268L0.573242 71.2842L28.8574 42.999L0 14.1426L14.1426 0L42.999 28.8574Z"
        fill={styles.color}
      />
    </svg>
  );
};

export default CloseIcon;
