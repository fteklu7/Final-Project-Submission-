import { Link } from "react-router-dom";
import Header from "../components/Header";

// shown for any URL that doesn't match a route
const NoPage = () => {
  return (
    <>
      <Header
        title="404"
        subtitle="That page doesn't exist."
        backgroundPic="aksum-stelae.jpg"
        fontFamily="'Playfair Display', serif"
      />
      <div className="text-center my-12">
        <Link to="/" className="bg-green-800 text-white px-6 py-3 rounded hover:bg-green-700">
          Back to Home
        </Link>
      </div>
    </>
  );
};

export default NoPage;
