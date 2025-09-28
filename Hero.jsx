import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm VIVETHA V K</h1>
        <p className={styles.description}>
          I am a final year Computer Science Engineering student at St. Joseph's Institute of  Technology with a passion for developing innovative software solutions. I have a solid understanding of data structures, algorithms, and object-oriented programming principles.
          Built multiple real-world projects including an Automated Waste Sorting System on AWS, a Women’s Safety Alert System, and a Store Inventory Management System with full-stack integration.

        </p>
        <a href="mailto:myemail@email.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
