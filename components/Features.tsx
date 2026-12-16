import styles from './Features.module.css'

export default function Features(){
    const trainers = [
  { id: 1, photo: "/card.png" },
  { id: 2, photo: "/card-1.png" },
  { id: 3, photo: "/card-2.png" },
  { id: 4, photo: "/card-3.png" },
  { id: 5, photo: "/card-4.png" },
  { id: 6, photo: "/card-5.png" },
  { id: 7, photo: "/card-6.png" },
  { id: 8, photo: "/card-7.png" },
];

    return(
        <section className={styles.teamSection}>
            <div className={styles.sectionInfo}>
                <h1>ПЕРСОНАЛЬНЫЕ ТРЕНЕРА</h1>
                <p>В нашей команде профессиональные тренеры, которые помогут вам достичь ваших фитнес-целей. Индивидуальный подход, мотивация и поддержка на каждом этапе вашего пути к успеху.</p>
                <div className={styles.cards}>

                </div>
            </div>
        </section>
    )
}