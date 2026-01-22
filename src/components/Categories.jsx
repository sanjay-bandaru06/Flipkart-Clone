import {
  FaMobileAlt,
  FaTshirt,
  FaTv,
  FaCouch,
  FaPlane,
  FaShoppingBasket,
  FaBolt
} from "react-icons/fa";
import "./styles/Categories.css";

const categories = [
  { icon: <FaBolt />, name: "Minutes" },
  { icon: <FaMobileAlt />, name: "Mobiles" },
  { icon: <FaTshirt />, name: "Fashion" },
  { icon: <FaTv />, name: "Electronics" },
  { icon: <FaCouch />, name: "Furniture" },
  { icon: <FaPlane />, name: "Flights" },
  { icon: <FaShoppingBasket />, name: "Grocery" }
];

export default function Categories() {
  return (
    <div className="categories">
      {categories.map((item, i) => (
        <div key={i} className="category">
          <div className="cat-icon">{item.icon}</div>
          <p>{item.name}</p>
        </div>
      ))}
    </div>
  );
}
