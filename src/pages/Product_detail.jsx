import axios from "axios";
import Footer from "../common/Footer";
import Header from "../common/Header";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Allproduct from "../common/AllproductCard";

function ProductDetailPage() {
  let [singleproduct, setSingleproduct] = useState()
  let [productdata, setProductData] = useState();
  let { item } = useParams()
  const FetchSingleProduct = async () => {
    try {
      const response = await axios.get(
        `https://dummyjson.com/products/${item}`

      );
      setSingleproduct(response.data);
    } catch (error) {
      console.log("Single Product api : ", error);
    }
  };
  useEffect(() => {
    window.scrollTo({
      top: 240,
      left: 0,
      behavior: "smooth"
    })
    FetchSingleProduct();

  }, [item]);
  console.log("single p api : ", singleproduct);



  const FetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products",
      );
      setProductData(response.data.products);
    } catch (error) {
      console.log("Product api : ", error);
    }
  };
  useEffect(() => {
    FetchProducts();
  }, []);


  return (
    <>
      <Header />
      <div>
        {/*------------- products-info-section-------------*/}
        <section className="product product-info">
          <div className="container">
            <div className="blog-bradcrum">
              <span><a href="index.html">Home</a></span>
              <span className="devider">/</span>
              <span><a href="product-sidebar.html">Shop</a></span>
              <span className="devider">/</span>
              <span><a href="#">Product Details</a></span>
            </div>
            <div className="product-info-section">
              <div className="row ">
                <div className="col-md-6">
                  <div className="product-info-img" data-aos="fade-right">
                    <div className="swiper product-top">
                      <div className="product-discount-content">
                        <h4>-50%</h4>
                      </div>
                      <div className="swiper-wrapper">
                        <div className="swiper-slide slider-top-img">
                          <img src={singleproduct?.thumbnail} />
                        </div>
                      </div>
                    </div>
                    <div className="swiper product-bottom">
                    </div>

                  </div>
                </div>
                <div className="col-md-6">
                  <div className="product-info-content" data-aos="fade-left">
                    <span className="wrapper-subtitle"> {singleproduct?.brand}</span>
                    <h5> {singleproduct?.title}
                    </h5>
                    <div className="ratings">
                      <span>
                        <svg width={75} height={15} viewBox="0 0 75 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7.5 0L9.18386 5.18237H14.6329L10.2245 8.38525L11.9084 13.5676L7.5 10.3647L3.09161 13.5676L4.77547 8.38525L0.367076 5.18237H5.81614L7.5 0Z" fill="#FFA800" />
                          <path d="M22.5 0L24.1839 5.18237H29.6329L25.2245 8.38525L26.9084 13.5676L22.5 10.3647L18.0916 13.5676L19.7755 8.38525L15.3671 5.18237H20.8161L22.5 0Z" fill="#FFA800" />
                          <path d="M37.5 0L39.1839 5.18237H44.6329L40.2245 8.38525L41.9084 13.5676L37.5 10.3647L33.0916 13.5676L34.7755 8.38525L30.3671 5.18237H35.8161L37.5 0Z" fill="#FFA800" />
                          <path d="M52.5 0L54.1839 5.18237H59.6329L55.2245 8.38525L56.9084 13.5676L52.5 10.3647L48.0916 13.5676L49.7755 8.38525L45.3671 5.18237H50.8161L52.5 0Z" fill="#FFA800" />
                          <path d="M67.5 0L69.1839 5.18237H74.6329L70.2245 8.38525L71.9084 13.5676L67.5 10.3647L63.0916 13.5676L64.7755 8.38525L60.3671 5.18237H65.8161L67.5 0Z" fill="#FFA800" />
                        </svg>
                      </span>
                      <span className="text">6 Reviews</span>
                    </div>
                    <div className="price">
                      <span className="price-cut">${singleproduct?.discountPercentage}</span>
                      <span className="new-price"> ${singleproduct?.price}</span>
                    </div>
                    <p className="content-paragraph">  {singleproduct?.description} </p>
                    <hr />
 
                    <hr />
                    <div className="product-details">
                      <p className="category">Category : <span className="inner-text">{singleproduct?.category}</span></p>
                      <p className="tags">Tags : <span className="inner-text"> {singleproduct?.tags}</span></p>
                      <p className="sku">SKU : <span className="inner-text">{singleproduct?.sku}</span></p>
                    </div>
                    <hr />

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*------------- products-info-end-------------*/}
        {/*------------- products-details-section-------------*/}
        <section className="product product-description">
          <div className="container">
            <div className="product-detail-section">
              <nav>
                <div className="nav nav-tabs nav-item" id="nav-tab" role="tablist">
                  <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home" aria-selected="true">Description</button>
                  <button className="nav-link" id="nav-review-tab" data-bs-toggle="tab" data-bs-target="#nav-review" type="button" role="tab" aria-controls="nav-review" aria-selected="false">Reviews</button>

                </div>
              </nav>
              <div className="tab-content tab-item" id="nav-tabContent">
                <div className="tab-pane fade show active" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab" tabIndex={0} data-aos="fade-up">
                  <div className="product-intro-section">
                    <h5 className="intro-heading">Introduction</h5>
                    <p className="product-details">
                      {singleproduct?.description}
                    </p>
                  </div>
                  <div className="product-feature">
                    <h5 className="intro-heading">Features :</h5>
                    <ul>
                      <li>
                        <p>slim body with metal cover</p>
                      </li>
                      <li>
                        <p>latest Intel Core i5-1135G7 processor (4 cores / 8 threads)</p>
                      </li>
                      <li>
                        <p>8GB DDR4 RAM and fast 512GB PCIe SSD</p>
                      </li>
                      <li>
                        <p>NVIDIA GeForce MX350 2GB GDDR5 graphics card backlit keyboard, touchpad with
                          gesture support</p>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="tab-pane fade" id="nav-review" role="tabpanel" aria-labelledby="nav-review-tab" tabIndex={0}>
                  <div className="product-review-section" data-aos="fade-up">
                    <h5 className="intro-heading">Reviews</h5>
                    <div className="review-wrapper">

                      {
                        singleproduct?.reviews.map((value, index) => {
                          return (
                            <div className="wrapper">
                              <div className="wrapper-aurthor">
                                <div className="wrapper-info">
                                  <div className="aurthor-img">
                                    <img src="../assets/images/homepage-one/aurthor-img-1.webp" alt="aurthor-img" />
                                  </div>
                                  <div className="author-details">
                                    <h5>{value?.reviewerName} </h5>

                                    <p>Email : {value?.reviewerEmail}</p>
                                  </div>
                                </div>
                                <div className="ratings">

                                  <span> <h5>{value?.rating}</h5>  </span>
                                </div>
                              </div>
                              <div className="wrapper-description">
                                <p className="wrapper-details"> {value.comment}
                                </p>
                              </div>
                            </div>
                          )
                        })
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*------------- products-details-end-------------*/}
        {/*------------- weekly-section-------------*/}
        <section className="product weekly-sale product-weekly footer-padding">
          <div className="container">
            <div className="section-title">
              <h5>Best Sell in this Week</h5>
              <Link to="/product_side_bar" className="view">View All</Link>
            </div>
            <div className="weekly-sale-section">
              <div className="row g-5">

                {productdata?.slice(1, 5).map((value, index) => {
                  return (
                    <Allproduct title={value.title} thumbnail={value.thumbnail} id={value.id} discountPercentage={value.discountPercentage} />
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />

      {/* <!--------------- weekly-section-end---------------> */}

    </>
  )
}
export default ProductDetailPage;