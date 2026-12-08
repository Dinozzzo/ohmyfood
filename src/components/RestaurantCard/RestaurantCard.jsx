import Link from "next/link";
import Image from "next/image";
import styles from "./RestaurantCard.module.css";

export default function RestaurantCard({ restaurant }) {
  return (
    <Link className={styles.card} href="/restaurant/la-palette-du-gout">
      <div className={styles.imageWrapper}>
        <Image className={styles.image} src="/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg" alt="La Palette du goût" width={490} height={175} />
        <span className={styles.badge}>Nouveau</span>
      </div>
      <div className={styles.info}>
        <hgroup>
          <h3 className={styles.name}>La palette du goût</h3>
          <p className={styles.location}>Ménilmontant</p>
        </hgroup>
        <svg className={styles.heart} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
    </Link>
  );
}
