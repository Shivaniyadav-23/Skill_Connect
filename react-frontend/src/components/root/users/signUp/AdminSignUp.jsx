import React, { useState } from "react";
import Footer from "../../fragments/footer/Footer";
import Background from "../../fragments/background/Background";
import { useNavigate } from "react-router-dom";
import SignUpAdminService from "../../../../api/signup/SignUpAdminService"; // create this service
import styles from "../../../../css/Forms.module.css";
import style from "../../../../css/Footer.module.css";
import LoadingDotsDark from "../login/animation/LoadingDotsDark";

const AdminSignUp = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [checked, setCheckBoxChecked] = useState("other");
  const [error, setError] = useState(false);
  const [info, setInfo] = useState({
    username: "",
    fullName: "",
    gender: "OTHER",
    email: "",
    password: "",
    repeatpassword: "",
    secretKey: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errors = {};

    if (!info.username) {
      errors.username = "Required";
    } else if (info.username.length < 5) {
      errors.username = "Minimum 5 char";
    }

    if (!info.fullName) {
      errors.fullName = "Required";
    } else if (info.fullName.length < 2 || info.fullName.length > 20) {
      errors.fullName = "2 to 20 char";
    }

    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(info.email)) {
      errors.email = "Invalid email address";
    }

    if (!info.password) {
      errors.password = "Required";
    }
    if (!info.repeatpassword) {
      errors.repeatpassword = "Required";
    }
    if (info.password !== info.repeatpassword) {
      errors.repeatpassword = "Passwords don't match";
    }

    if (!info.secretKey) {
      errors.secretKey = "Secret key is required";
    }

    return errors;
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    const errors = validate();
    setErrors(errors);

    if (Object.keys(errors).length === 0) {
      setLoading(true);

      const payload = {
        username: info.username,
        fullName: info.fullName,
        gender: info.gender,
        email: info.email,
        password: info.password,
        secretKey: info.secretKey,
      };

      await SignUpAdminService(payload)
        .then((response) => {
          if (response.status === 201) {
            navigate("/login");
          }
        })
        .catch((err) => {
          setError(true);
          setLoading(false);
        });
    }
  };

  return (
    <>
      <main className={styles.form_style}>
        <h2>Admin Sign up</h2>
        {error && (
          <div className={styles.errors}>
            This username, email, or secret key is invalid.
          </div>
        )}

        <form className={styles.signup_form} onSubmit={submitHandler}>
          <section className={styles.form_field}>
            <input
              id="username"
              type="text"
              name="username"
              value={info.username}
              onChange={(e) => setInfo({ ...info, username: e.target.value })}
            />
            <label htmlFor="username" className={styles.label_name}>
              <span className={styles.content_name}>Username</span>
              {errors.username && (
                <small className={styles.errors}>{errors.username}</small>
              )}
            </label>
          </section>

          <section className={styles.form_field}>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={info.fullName}
              onChange={(e) => setInfo({ ...info, fullName: e.target.value })}
            />
            <label htmlFor="fullName" className={styles.label_name}>
              <span className={styles.content_name}>Full Name</span>
              {errors.fullName && (
                <small className={styles.errors}>{errors.fullName}</small>
              )}
            </label>
          </section>

          <section className={styles.form_field}>
            <label id="gender" className={styles.label_name}>
              <span className={styles.content_name}>Gender</span>
            </label>
          </section>

          <section className={styles.checkbox_choice_section}>
            <input
              onClick={() => setCheckBoxChecked("male")}
              onChange={() => setInfo({ ...info, gender: "MALE" })}
              checked={checked === "male"}
              type="checkbox"
              id="checkbox1"
            />
            <label className={styles.checkbox} htmlFor="checkbox1">
              Male
            </label>
            <input
              onClick={() => setCheckBoxChecked("female")}
              onChange={() => setInfo({ ...info, gender: "FEMALE" })}
              checked={checked === "female"}
              type="checkbox"
              id="checkbox2"
            />
            <label className={styles.checkbox} htmlFor="checkbox2">
              Female
            </label>
            <input
              onClick={() => setCheckBoxChecked("other")}
              onChange={() => setInfo({ ...info, gender: "OTHER" })}
              checked={checked === "other"}
              type="checkbox"
              id="checkbox3"
            />
            <label className={styles.checkbox} htmlFor="checkbox3">
              Other
            </label>
          </section>

          <section className={styles.form_field}>
            <input
              id="email"
              type="email"
              name="email"
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
            />
            <label htmlFor="email" className={styles.label_name}>
              <span className={styles.content_name}>Email</span>
              {errors.email && (
                <small className={styles.errors}>{errors.email}</small>
              )}
            </label>
          </section>

          <section className={styles.form_field}>
            <input
              id="password"
              type="password"
              name="password"
              value={info.password}
              onChange={(e) => setInfo({ ...info, password: e.target.value })}
            />
            <label htmlFor="password" className={styles.label_name}>
              <span className={styles.content_name}>Password</span>
              {errors.password && (
                <small className={styles.errors}>{errors.password}</small>
              )}
            </label>
          </section>

          <section className={styles.form_field}>
            <input
              id="repeatpassword"
              type="password"
              name="repeatpassword"
              value={info.repeatpassword}
              onChange={(e) =>
                setInfo({ ...info, repeatpassword: e.target.value })
              }
            />
            <label htmlFor="repeatpassword" className={styles.label_name}>
              {!errors.repeatpassword && (
                <span className={styles.content_name}>Confirm Password</span>
              )}
              {errors.repeatpassword && (
                <small className={styles.errors}>{errors.repeatpassword}</small>
              )}
            </label>
          </section>

          {/* Extra Secret Key Field */}
          <section className={styles.form_field}>
            <input
              id="secretKey"
              type="password"
              name="secretKey"
              value={info.secretKey}
              onChange={(e) => setInfo({ ...info, secretKey: e.target.value })}
            />
            <label htmlFor="secretKey" className={styles.label_name}>
              <span className={styles.content_name}>Secret Key</span>
              {errors.secretKey && (
                <small className={styles.errors}>{errors.secretKey}</small>
              )}
            </label>
          </section>

          <section className={styles.form_field}>
            {loading && <LoadingDotsDark />}
            {!loading && (
              <button id="button" type="submit" className={styles.button}>
                Sign up
              </button>
            )}
          </section>
        </form>
      </main>
      <Footer class={style.footer} />
      <Background />
    </>
  );
};

export default AdminSignUp;
