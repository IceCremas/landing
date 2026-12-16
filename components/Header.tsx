import styles from './Header.module.css'

export default function Header(){
    return(
        <>
        
        <header className={styles.header}>
                <div className={styles.headerInfo}>
                    <img src="/logo.png" alt="#" className={styles.logo} />
                    <nav>
                    <ul className={styles.navList}>
                        <li>Инструкторы</li>
                        <li>Секции</li>
                        <li>Новости</li>
                        <li>Контакты</li>
                    </ul>
                    </nav>
                </div>
        </header>
        </>
    )
}