import styles from "./assets/styles/main.module.scss";
import "normalize.css";
import LogoHeader from "./components/LogoHeader/LogoHeader";
import Hero from "./components/Hero/Hero";
import TimeLine from "./components/Timeline/TimeLine";
import Timeline2 from "./components/TimeLine2/TimeLine2";
import PayMent from "./components/PayMent/PayMent";
import LogoFooter from "./components/LogoFooter/LogoFooter";

function App() {
  const { container } = styles;
  return (
    <div className={container}>
      <LogoHeader />
      <Hero />
      <TimeLine />
      <Timeline2 />
      <PayMent />
      <LogoFooter />
    </div>
  );
}

export default App;
