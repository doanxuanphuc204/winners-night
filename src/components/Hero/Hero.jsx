import styles from "./styles.module.scss";
export default function Hero() {
  const { hero, overlay, box, year, title, subtitle, desc } = styles;

  return (
    <section className={hero}>
      <div className={overlay}>
        <div className={box}>
          <span className={year}>2026</span>
          <h1 className={title}>
            WINNERS'
            <br />
            NIGHT
          </h1>
          <p className={subtitle}>
            THE WORLD'S FIRST AWARD CEREMONY
            <br />
            MADE A NATURAL CAVE!
          </p>
          <p className={desc}>
            Step into the world of architectural excellence at the highly
            anticipated 2026 Asia Architecture Design Awards, an extraordinary
            red carpet event set to dazzle at the marvelous Dragon Pearl Cave in
            Quang Ninh, Viet Nam. This prestigious gathering will attract the
            crème de la crème of the design and build industry, including
            renowned industry experts, visionary real estate developers, and
            distinguished professionals in the world of architecture.
          </p>

          <p className={desc}>
            Against the backdrop of Dragon Pearl Cave' breathtaking majesty,
            this star-studded affair will recognize and honor outstanding
            achievements in architecture throughout Asia. Showcasing innovative
            designs, sustainable practices, and groundbreaking concepts, this
            red carpet event promises to be an unforgettable celebration of
            creativity and ingenuity. Get ready to be inspired, as we roll out
            the red carpet and shine a spotlight on the remarkable visionaries
            shaping the future of our built environment.
          </p>
        </div>
      </div>
    </section>
  );
}
