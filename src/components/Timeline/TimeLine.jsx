import styles from "./styles.module.scss";

const TimeData = [
  {
    time: "3:00PM",
    title: "REGISTRATION",
    desc: "Start your event as you glide along the red carpet upon arrival at the 2026 AADA Winners' Night. From the very first step, guests are welcomed into a world of elegance and wonder, where soft lighting dances across the cavern walls and the natural grandeur of the cave sets a dramatic tone for the night ahead.",
  },
  {
    time: "3:30PM",
    title: "THE TALENTVERSE X HALL OF FAME",
    desc: "Step into an immersive showcase set within the majestic chambers of Dragon Pearl Cave, where TALENTVERSE meets the HALL OF FAME in a luminous celebration of architectural and design excellence. Sip on welcome cocktails as you wander through curated displays by AAO’s esteemed partners and award winners, capturing stunning photographs and connecting with fellow creatives.",
  },
  {
    time: "5:00PM",
    title: "OPENING CEREMONY",
    desc: "The night opens with a captivating art performance fused with immersive 3D mapping, transforming the ancient walls of Dragon Pearl Cave into a living canvas of light and motion. This striking visual spectacle sets the tone for an unforgettable celebration of creativity and design.",
  },
  {
    time: "5:30PM",
    title: "OPENING SECTION BY ASIA AWARDS ORGANIZATION",
    desc: "Special opening section...",
  },
  {
    time: "6:00PM",
    title: "DINNER CELEBRATION",
    desc: "The spotlight turns to excellence as the 2026 Asia Hospitality Awards honor visionary hotels, resorts, and hospitality leaders shaping unforgettable guest experiences across the region. Each award moment celebrates bold ideas, refined craft, and the passion behind Asia’s most inspiring hospitality destinations.",
  },
  {
    time: "8:15PM",
    title: "CLOSING CEREMONY",
    desc: "Guests are invited to indulge in a curated dining experience set against the enchanting backdrop of Dragon Pearl Cave. Savor an exquisite menu crafted to delight the senses, accompanied by soft music, warm lighting, and the shared joy of connection. It’s a moment to unwind, toast to excellence, and celebrate remarkable achievements in an unforgettable setting.",
  },
  {
    time: "9:15PM",
    title: "AFTER PARTY",
    desc: "The evening reaches its pinnacle as the 2026 Asia Architecture Design Awards celebrate the visionaries redefining the built environment across Asia. This ceremony honors groundbreaking concepts, exceptional craftsmanship, and designs that shape the way we live, work, and experience space.",
  },
];

export default function TimeLine() {
  const {
    TimeLine,
    TimeLineWrapper,
    TimeLineTitle,
    TimeLineList,
    TimeLineItem,
    TimeLineTime,
    TimeLineDot,
    TimeLineContent,
    TimeLineDesc,
  } = styles;

  return (
    <section className={TimeLine}>
      <div className={TimeLineWrapper}>
        <h2 className={TimeLineTitle}>THE AGENDA</h2>

        <div className={TimeLineList}>
          {TimeData.map((item, index) => (
            <div key={index} className={TimeLineItem}>
              <div className={TimeLineTime}>{item.time}</div>

              <div className={TimeLineDot} />

              <div>
                <div className={TimeLineContent}>{item.title}</div>
                <div className={TimeLineDesc}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
