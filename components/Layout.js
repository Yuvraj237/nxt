import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({
  children,
  title = "Lorem Ipsum — Boutique Heritage Hotel, Jaipur",
  description = "Lorem Ipsum is a restored 19th-century boutique hotel in the old quarter of Jaipur, offering heritage rooms, courtyard dining, and a rooftop spa.",
}) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
