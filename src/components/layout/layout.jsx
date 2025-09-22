import styles from "./layout.module.css";
import { Link } from "react-router";

const Layout = ({ children }) => {
  const links = [
    { to: "/vehicles", label: "Vehicles" },
    { to: "/statistics", label: "Statistics" },
    { to: "/settings", label: "Settings" },
  ];

  return (
    <div className={styles.container}>
      <header></header>

      <aside>
        <div className={styles.logo}></div>
        <ul>
          {links.map((link, i) => {
            return (
              <li key={i}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            );
          })}
        </ul>
      </aside>

      <main>{children}</main>
    </div>
  );
};

export default Layout;
