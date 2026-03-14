import calendar from "../../assets/images/fi-rr-calendar.png";
import clock from "../../assets/images/fi-br-clock.png";
import star from "../../assets/images/fi-rr-star.png";
import marker from "../../assets/images/fi-rr-marker.png";

import styles from "./styles.module.scss";

const Timeline2Data = [
  {
    icon: calendar,
    title: "Friday",
    subtitle: "26 June 2026",
  },
  {
    icon: clock,
    title: "The Program",
    subtitle: "15:00 - 21:00",
  },
  {
    icon: marker,
    title: "Dragon Pearl Cave",
    subtitle: "Quang Ninh, Vietnam",
  },
  {
    icon: star,
    title: "DRESSCODE",
    subtitle: "Smart Casual",
  },
];

export default function Timeline2() {
  const { container, box, icon, title, subtitle, registerText } = styles;

  return (
    <>
      <div className={registerText}>Register today to secure your spot!</div>
      <div className={container}>
        {Timeline2Data.map((item, index) => (
          <div key={index} className={box}>
            <img className={icon} src={item.icon} alt={item.title} />
            <div className={title}>{item.title}</div>
            <div className={subtitle}>{item.subtitle}</div>
          </div>
        ))}
      </div>
    </>
  );
}
