import { useEffect, useState } from "react";
import "./ScrollProgress.css";

function ScrollProgress() {

  const [width, setWidth] = useState(0);

  useEffect(() => {

    const handleScroll = () => {

      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const current =
        (window.scrollY / total) * 100;

      setWidth(current);

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <div
      className="progress-bar"
      style={{ width: `${width}%` }}
    />

  );

}

export default ScrollProgress;