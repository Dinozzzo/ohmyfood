import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.notFound}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 className={styles.title}>Page introuvable</h1>
      <p className={styles.message}>Oups ! La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <Link href="/" className={styles.homeLink}>
        Retour à l'accueil
      </Link>
    </section>
  );
}
