import React from "react";
import "./category.css";
import ManImg from "../../assets/images/Man.png";
import Man2Img from "../../assets/images/man2.png";
import cottonImg from "../../assets/images/cotton.png"
import SummerImg from "../../assets/images/summer.png"
import weddingImg from "../../assets/images/wedding.png"
import springImg from "../../assets/images/spring.png"
import casualImg from "../../assets/images/casual.png"
import hatsImg from "../../assets/images/hats.png"

function Category() {
  return (
    <div className="bigpart">
      <div className="category-header">
        <h3 className="categori">Categories</h3>
        <button className="btn">+ Add Category</button>
      </div>

      <div className="Categories">
        <div className="card">
          <div className="img-wrapper">
            <img src={ManImg} alt="Images🪄" />
          </div>
          <h4>Men Clothes</h4>
          <p>24 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={Man2Img} alt="Images🪄" />
          </div>
          <h4>Women Clothes</h4>
          <p>12 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={ManImg} alt="Images🪄" />
          </div>
          <h4>Accessories</h4>
          <p>43 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={cottonImg} alt="Images🪄" />
          </div>
          <h4>Cotton Clothes</h4>
          <p>31 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={SummerImg} alt="Images🪄" />
          </div>
          <h4>Summer Clothes</h4>
          <p>26 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={weddingImg} alt=Images🪄"" />
          </div>
          <h4>Wedding Clothes</h4>
          <p>52 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={springImg} alt="" />
          </div>
          <h4>Spring Collection</h4>
          <p>24 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={casualImg} alt="Images🪄" />
          </div>
          <h4>Casual Clothes</h4>
          <p>52 items</p>
        </div>

        <div className="card">
          <div className="img-wrapper">
            <img src={hatsImg} alt="Images🪄" />
          </div>
          <h4>Hats</h4>
          <p>26 items</p>
        </div>
      </div>
    </div>
  );
}

export default Category;