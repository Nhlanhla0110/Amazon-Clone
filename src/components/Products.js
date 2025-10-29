import React from "react";
import Product from "./Product";
import "./Products.css";

const Products = () => {
  return (
    <>
      <div className="products_row">
        <Product
          id="1"
          title="SanDisk 1TB Portable NVMe SSD — High-Speed External Drive"
          image="https://www.firstshop.co.za/cdn/shop/files/sdssde30-1t00-g26-external-solid-state-drives-44634967408804.png?v=1713118429&width=1000"
          rating={5}
          price={119.99}
        />
        <Product
          id="2"
        	title="Fujica X-E4 Mirrorless Camera Kit — 26MP, 4K Video, Compact"
          image="https://www.ormsdirect.co.za/cdn/shop/products/fujifilm-x-t5-mirrorless-digital-camera-with-16-80mm-lens-black-front.webp?v=1678359632&width=700"
          rating={4}
          price={849.0}
        />
      </div>
      <div className="products_row">
        <Product
          id="3"
          title="AeroBuds Pro True Wireless Earbuds — Active Noise Canceling"
          image="https://cdn-img.oraimo.com/fit-in/600x600/NG/album/oeb-e108d/oeb-e108d.png"
          rating={4}
          price={129.5}
        />
        <Product
          id="4"
          title="Orion OnePlus X5 — 6.7\ AMOLED, 256GB, 5G Smartphone"
          image="https://www.zeekonline.co.za/cdn/shop/products/002_7fb0f664-637f-40ce-aee3-37ec864ab547_grande.jpg?v=1596896778"
          rating={5}
          price={699.99}
        />
        <Product
          id="5"
          title="DJI Avata 2 Fly More Combo FPV Drone with Three Batteries"
          image="https://m.media-amazon.com/images/I/611rw1ykrAL._AC_SL1500_.jpg"
          rating={2}
          price={269.99}
        />
      </div>
      <div className="products_row">
      <Product
        id="6"
        title="NestSight Smart Doorbell — 2K HDR, Two-Way Audio"
        image="https://hnsfpau.imgix.net/5/images/detailed/352/T8210CW1_1.jpg?fit=fill&bg=0FFF&w=785&h=441&auto=format,compress"
        rating={4}
        price={149.99}
      />
      </div>
    </>
  );
};

export default Products;
