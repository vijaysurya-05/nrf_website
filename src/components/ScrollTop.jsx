import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

const ScrollTop = () => {

  const [visible, setVisible] = useState(false);

  useEffect(() => {

    const toggleVisibility = () => {

      if (window.scrollY > 500) {

        setVisible(true);

      } else {

        setVisible(false);

      }

    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener("scroll", toggleVisibility);

  }, []);

  const scrollToTop = () => {

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  };

  return (

    <button
      className={`scroll-top ${visible ? "show" : ""}`}
      onClick={scrollToTop}
    >

      <FiArrowUp />

    </button>

  );

};

export default ScrollTop;