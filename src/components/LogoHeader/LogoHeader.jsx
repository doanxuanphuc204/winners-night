import logo2 from "../../assets/images/logo_2_AAO.png";
import logo1 from "../../assets/images/logo_AAO.png";
import styles from "./styles.module.scss";
export default function LogoHeader() {
  const { logoheader, csslogo2, csslogo1 } = styles;

  return (
    <div className={logoheader}>
      <img className={csslogo1} src={logo1} alt="logo1" />
      <img className={csslogo2} src={logo2} alt="logo2" />
    </div>
  );
}
