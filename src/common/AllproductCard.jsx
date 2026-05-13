import { Link } from "react-router-dom";

function Allproduct({ thumbnail, title, price, discountPercentage, id }) {
  return (
    <>


      <div className="col-lg-3 col-sm-6">
        <Link to={`/product-detail-page/${id}`}>
        <div className="product-wrapper" data-aos="fade-up">
          <div className="product-img">
            <img
              src={thumbnail}
              alt="product-img"
            />
            <div className="product-cart-items">
              <a href="#" className="cart cart-item">

              </a>
              <a
                href="wishlist.html"
                className="favourite cart-item"
              >

              </a>
              <a
                href="compaire.html"
                className="compaire cart-item"
              >
              </a>
            </div>
          </div>
          <div className="product-info">
            <div className="ratings">
              <span>
                <svg
                  width={75}
                  height={15}
                  viewBox="0 0 75 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.5 0L9.18386 5.18237H14.6329L10.2245 8.38525L11.9084 13.5676L7.5 10.3647L3.09161 13.5676L4.77547 8.38525L0.367076 5.18237H5.81614L7.5 0Z"
                    fill="#FFA800"
                  />
                  <path
                    d="M22.5 0L24.1839 5.18237H29.6329L25.2245 8.38525L26.9084 13.5676L22.5 10.3647L18.0916 13.5676L19.7755 8.38525L15.3671 5.18237H20.8161L22.5 0Z"
                    fill="#FFA800"
                  />
                  <path
                    d="M37.5 0L39.1839 5.18237H44.6329L40.2245 8.38525L41.9084 13.5676L37.5 10.3647L33.0916 13.5676L34.7755 8.38525L30.3671 5.18237H35.8161L37.5 0Z"
                    fill="#FFA800"
                  />
                  <path
                    d="M52.5 0L54.1839 5.18237H59.6329L55.2245 8.38525L56.9084 13.5676L52.5 10.3647L48.0916 13.5676L49.7755 8.38525L45.3671 5.18237H50.8161L52.5 0Z"
                    fill="#FFA800"
                  />
                  <path
                    d="M67.5 0L69.1839 5.18237H74.6329L70.2245 8.38525L71.9084 13.5676L67.5 10.3647L63.0916 13.5676L64.7755 8.38525L60.3671 5.18237H65.8161L67.5 0Z"
                    fill="#FFA800"
                  />
                </svg>
              </span>
            </div>
            <div className="product-description">
              <a
                href="product-info.html"
                className="product-details"
              >
                {" "}
                <p>{title}</p>
                
              </a>
              <div className="price">
                <span className="price-cut">{price}</span>
                <span className="new-price">{discountPercentage}</span>
              </div>
            </div>
          </div>
          <div className="product-cart-btn">
            <Link to={`/product-detail-page/${id}`} className="product-btn">
              View Product
            </Link>
          </div>
        </div>
     </Link>
      </div>

    </>
  )
}
export default Allproduct;