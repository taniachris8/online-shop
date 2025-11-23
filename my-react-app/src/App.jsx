import './App.css'
import { ShopItemFunc } from './components/ShopItemFunc.jsx';

const item = {
  brand: "Tiger of Sweden",
  title: "Leonard coat",
  description: "Minimalistic coat in cotton-blend",
  descriptionFull:
    "Women's minimalistic overcoat in cotton-blend. Features a stand-up collar, concealed front closure and single back vent. Slim fit with clean, straight shape. Above-knee length.",
  price: 399,
  currency: "£",
  image: "/suit.jpg",
};

function App() {

  return (
    <>
      <div className="container">
        <div className="background-element"></div>
        <div className="highlight-window">
          <div className="highlight-overlay"></div>
        </div>
        <div className="item-wrapper">
          <img src={item.image} alt="product-photo" className="item-image" />
          <div className="window">
            <ShopItemFunc item={item} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App
