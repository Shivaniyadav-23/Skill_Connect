import React, { useState, useLayoutEffect, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackgroundHome from "../fragments/background/BackgroundHome";
import HomeDataService from "../../../api/hobby/HomeDataService";
import AuthenticationService from "../../../api/authentication/AuthenticationService";
import Footer from "../fragments/footer/Footer";
import userStyles from "../../../css/UserHome.module.css";
import adminStyles from "../../../css/AdminTable.module.css";
import style from "../../../css/Footer.module.css";
import axiosInstance from "../../../api/customAxiosConfig/CustomAxiosConfig";

const UserHome = () => {
  const navigate = useNavigate();
  const isUserLoggedIn = AuthenticationService.isUserLoggedIn();
  const isBusinessLoggedIn = AuthenticationService.isBusinessLoggedIn();
  const isAdminLoggedIn = AuthenticationService.isAdminLoggedIn();

  const [state, setState] = useState({ hobbies: [] });
  const [welcomeDiv, setWelcomeDiv] = useState({ showDiv: false });
  const [hobbies, setHobbies] = useState([]);

  // Fetch hobbies for user/business
  useLayoutEffect(() => {
    let unmounted = false;
    HomeDataService().then((response) => {
      if (!unmounted) {
        setState(response.data);
        setWelcomeDiv({ showDiv: false });
        if (!Object.keys(response.data).length) {
          setWelcomeDiv({ showDiv: true });
        }
      }
    });
    return () => {
      unmounted = true;
    };
  }, [isBusinessLoggedIn, isUserLoggedIn]);

  // Fetch pending hobbies for admin
  useEffect(() => {
    if (isAdminLoggedIn) {
      axiosInstance
        .get("/hobbies/pending-hobbies")
        .then((res) => setHobbies(res.data))
        .catch((err) => console.error("Error fetching hobbies:", err));
    }
  }, [isAdminLoggedIn]);

  const handleApprove = async (hobby) => {
    try {
      // construct full payload for backend
      const updatedHobby = {
        id: hobby.id,
        name: hobby.name,
        slogan: hobby.slogan,
        intro: hobby.intro,
        description: hobby.description,
        category: hobby.category?.name || hobby.category, // depends on what your GET gives
        creator: hobby.creator,
        price: hobby.price,
        location: hobby.location?.name || hobby.location,
        contactInfo: hobby.contactInfo,
        profileImgUrl: hobby.profileImgUrl,
        galleryImgUrl1: hobby.galleryImgUrl1,
        galleryImgUrl2: hobby.galleryImgUrl2,
        galleryImgUrl3: hobby.galleryImgUrl3,
        profileImg_id: hobby.profileImg_id,
        galleryImg1_id: hobby.galleryImg1_id,
        galleryImg2_id: hobby.galleryImg2_id,
        galleryImg3_id: hobby.galleryImg3_id,
        username: hobby.username,
        approved: true, // ✅ important
      };

      await axiosInstance.put("/hobbies", updatedHobby);

      // update local state
      setHobbies((prev) =>
        prev.map((h) => (h.id === hobby.id ? { ...h, approved: true } : h))
      );
    } catch (error) {
      console.error("Error approving hobby:", error);
    }
  };

  const handleReject = (id) => {
    axiosInstance
      .delete(`/hobbies/${id}`)
      .then(() => {
        setHobbies((prev) => prev.filter((h) => h.id !== id));
      })
      .catch((err) => console.error("Error rejecting hobby:", err));
  };

  const handleSort = (value) => (event) => {
    event.preventDefault();
    if (isUserLoggedIn) {
      navigate(`/hobbie/${value}`, { state: { id: value } });
    } else if (isBusinessLoggedIn) {
      navigate(`/offer/${value}`, { state: { id: value } });
    }
  };

  return (
    <>
      <BackgroundHome />

      {/* USER / BUSINESS */}
      {(isUserLoggedIn || isBusinessLoggedIn) && (
        <main className={userStyles.hobbie_main}>
          <section className={userStyles.hobbie_container_home}>
            {state.length !== undefined && (
              <section className={userStyles.cards}>
                {state.map((hobby) => (
                  <div
                    data-testid={hobby.id}
                    key={hobby.id}
                    className={userStyles.rapper}
                  >
                    <Link
                      to="#"
                      onClick={handleSort(hobby.id)}
                      className={userStyles.card}
                      id={hobby.id}
                    >
                      <section className={userStyles.card_image_container}>
                        <img src={hobby.profileImgUrl} alt="hobby" />
                      </section>
                      <section className={userStyles.card_content}>
                        <p className={userStyles.card_title}>{hobby.name}</p>
                        <div className={userStyles.card_info}>
                          <p className={userStyles.text_medium}>
                            Find out more...
                          </p>
                          <p className={userStyles.card_price}>
                            {hobby.price} CHF
                          </p>
                        </div>
                      </section>
                    </Link>
                  </div>
                ))}
              </section>
            )}

            {welcomeDiv.showDiv && (
              <div>
                <article className={userStyles.introduction_home}>
                  <div className={userStyles.intro_text}>
                    {isUserLoggedIn && (
                      <div>
                        <p className={userStyles.intro}>
                          You have no hobbie matches.
                        </p>
                        <div className={userStyles.buttuns}>
                          <button className={userStyles.link}>
                            <Link to="/test" className={userStyles.btn}>
                              Discover
                            </Link>
                          </button>
                        </div>
                      </div>
                    )}
                    {isBusinessLoggedIn && (
                      <div>
                        <p className={userStyles.intro}>
                          You have no hobbie offers.
                        </p>
                        <div className={userStyles.buttuns}>
                          <button className={userStyles.link}>
                            <Link to="/create-offer" className={userStyles.btn}>
                              Create Offer
                            </Link>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            )}
          </section>
        </main>
      )}

      {/* ADMIN */}
      {isAdminLoggedIn && (
        <main className={adminStyles.table_main}>
          <section className={adminStyles.table_container}>
            <h2 className={adminStyles.table_heading}>Pending Hobbies</h2>
            <div className={adminStyles.table_wrapper}>
              <table className={adminStyles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Slogan</th>
                    <th>Intro</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Creator</th>
                    <th>Price</th>
                    <th>Location</th>
                    <th>Contact Info</th>
                    <th>Username</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {hobbies.map((hobby, index) => (
                    <tr key={index}>
                      <td>{hobby.name}</td>
                      <td>{hobby.slogan}</td>
                      <td>{hobby.intro}</td>
                      <td>{hobby.description}</td>
                      <td>{hobby.category?.name}</td>
                      <td>{hobby.creator}</td>
                      <td>{hobby.price} CHF</td>
                      <td>{hobby.location?.name}</td>
                      <td>{hobby.contactInfo}</td>
                      <td>{hobby.username}</td>
                      <td>
                        {hobby.approved ? (
                          <span style={{ color: "green", fontWeight: "bold" }}>
                            Approved
                          </span>
                        ) : (
                          <div style={{ display: "flex", gap: "10px" }}>
                            <button
                              className={adminStyles.btn_approve}
                              onClick={() => handleApprove(hobby)}
                            >
                              Approve
                            </button>
                            <button
                              className={adminStyles.btn_reject}
                              onClick={() => handleReject(hobby.id)}
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      <Footer class={style.footer_hobbie_details} />
    </>
  );
};

export default UserHome;
