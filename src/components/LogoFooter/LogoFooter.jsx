import styles from "./styles.module.scss";

export default function LogoFooter() {
  const { footer, footerCopyright } = styles;
  return (
    <>
      <div className={footer}>
        <p></p>
      </div>

      <p className={footerCopyright}>
        COPYRIGHT © 2023 - All rights reserved - Asia Awards Organization PTE.
        LTD.
      </p>
    </>
  );
}
