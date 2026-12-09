"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./RestaurantCard.module.css";
import { useState, useId } from "react";

export default function RestaurantCard({ restaurant }) {
  const [isLiked, setIsLiked] = useState(false);
  const gradientId = useId();

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image className={styles.image} src={restaurant.image} alt={restaurant.name} width={490} height={175} />
        {restaurant.isNew && <span className={styles.badge}>Nouveau</span>}
      </div>

      <div className={styles.info}>
        <hgroup>
          <h3 className={styles.name}>
            <Link className={styles.link} href={`/restaurant/${restaurant.slug}`}>
              {restaurant.name}
            </Link>
          </h3>
          <p className={styles.location}>{restaurant.location}</p>
        </hgroup>
        <button
          className={styles.likeButton}
          type="button"
          onClick={() => setIsLiked(!isLiked)}
          aria-label={isLiked ? `Retirer  ${restaurant.name} des favoris` : `Ajouter ${restaurant.name} aux favoris`}
        >
          <svg
            className={styles.heart}
            viewBox="0 0 24 24"
            fill={isLiked ? `url(#${gradientId})` : "none"}
            stroke={isLiked ? `url(#${gradientId})` : "currentColor"}
            strokeWidth="2"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9356DC" /> {/* violet, en haut */}
                <stop offset="100%" stopColor="#FF79DA" /> {/* rose, en bas */}
              </linearGradient>
            </defs>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>
    </article>
  );
}
