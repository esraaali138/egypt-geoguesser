import { Link } from "react-router";

function Footer() {
  return (
    <div>
      <div className="flex gap-4">
        <Link to="/play">العب</Link>
      </div>
    </div>
  );
}

export default Footer;
