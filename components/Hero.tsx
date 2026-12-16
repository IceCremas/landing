import Image from "next/image";
import styles from "./Hero.module.css";
import Header from "./Header";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/hero.png"
        alt="№"
        fill
        className={styles.bg}
      />
      <Header />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <Image
          src="/hero-logo.png"
          alt="Логотип"
          width={200}
          height={80}
          className={styles.logo}
        />
      </div>
    </section>
  );
}