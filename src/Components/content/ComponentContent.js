import { useSelector, useDispatch } from "react-redux";
import { selectProduct, selectTopping } from "../../reducers/store";
import "./style.css";
import ComponentOrderItem from "./orderItem/ComponentOrderItem";
import { setOrderItem } from "../../reducers/slices/orderItem";
import { useState } from "react";

const ComponentContent = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProduct) || [];
  const topping = useSelector(selectTopping) || [];
  const [productChoose, setProductChoose] = useState({});
  const [toppingChoose, setToppingChoose] = useState({});
    // custom giá tiền để hiển thị
  const customPrice = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString("vi-VN").replaceAll(",", ".");
};
const handleChooseProduct = (data)=>{
  setProductChoose(data);
}
const handleChooseTopping = (data)=>{
  setToppingChoose(data);
}
  return (
    <>
    {/* danh sach san pham */}
    <h2 style={{marginLeft:"20px", marginTop:"30px"}}>Danh Sách Sản Phẩm</h2>
    <div className="content-wrap">
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.Product_code} onClick={()=>{handleChooseProduct(p)}}>
            <div className="product-name" title={p.product_name}>
              {p.product_name}
            </div>

            <div className="product-price">
              {p.sizes.map((s)=> s.size_name + " ( " + customPrice(s.Price)+" ) " )}
            </div>
          </div>
        ))}
      </div>
      {/* danh sach topping */}
    <h2 style={{marginLeft:"20px", marginTop:"30px", marginBottom:"15px"}}>Danh Sách Topping</h2>
      <div className="product-grid">
        {topping.map((item) => (
          <div className="product-card" key={item.Topping_id}  onClick={()=>{handleChooseTopping(item)}}>
            <div className="product-name" title={item.topping_name}>
              {item.topping_name}
            </div>

            <div className="product-price">
              {customPrice(item.Price)}
            </div>
          </div>
        ))}
      </div>
      <h2 style={{marginLeft:"20px", marginTop:"30px", marginBottom:"15px"}}>Order item</h2>
      <ComponentOrderItem dataProductChoose ={productChoose} dataToppingChoose={toppingChoose}/>
    </div>
    </>
  );
};

export default ComponentContent;
