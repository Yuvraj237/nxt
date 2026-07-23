import "../styles/globals.scss";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Bootstrap's JS (for the navbar toggler, collapse, etc.) touches the
    // `document` object, so it's imported client-side only.
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return <Component {...pageProps} />;
}
