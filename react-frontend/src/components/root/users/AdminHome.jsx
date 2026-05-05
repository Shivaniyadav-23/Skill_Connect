import React from "react";
import styles from "../../../css/UserHome.module.css";
import style from "../../../css/Footer.module.css";
import Footer from "../fragments/footer/Footer";
import BackgroundHome from "../fragments/background/BackgroundHome";

const AdminHome = () => {
  return (
    <>
      <BackgroundHome />
      <main className={styles.hobbie_main}>
        <section className={styles.hobbie_container_home}>
          <h2>Welcome Admin 👑</h2>
          <p>You can manage users, businesses, and hobbies here.</p>
        </section>
      </main>
      <Footer class={style.footer_hobbie_details} />
    </>
  );
};

export default AdminHome;
