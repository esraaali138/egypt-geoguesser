import { Link } from "react-router";

function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold">فين في مصر؟</h1>
      <p className="mt-2">شوف الصورة وخمّن المكان على الخريطة</p>
      <Link
        to="/play"
        className="inline-block mt-6 bg-accent text-white px-8 py-3 rounded-xl"
      >
        ابدأ التحدي
      </Link>
    </div>
  );
}

export default HomePage;
