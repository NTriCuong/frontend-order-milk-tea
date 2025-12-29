import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./style.css";
import { addItemOrder } from "../../../reducers/slices/orderItem";

const ComponentOrderForm = ({ dataProductChoose, dataToppingChoose }) => {
  const dispatch = useDispatch();
  const [listTopping, setListTopping] = useState([]);

  // ====== STATES CẦN LẤY KHI ACCEPT ======
  const [sizeProductId, setSizeProductId] = useState("");
  const [quantityCups, setQuantityCups] = useState(1);

  // topping qty theo từng toppingId
  // { TP001: 2, TP003: 1 }
  const [toppingQtyMap, setToppingQtyMap] = useState({});

  const customPrice = (value) => {
    const n = Number(String(value).replace(/[^\d-]/g, ""));
    if (!Number.isFinite(n)) return "0";
    return n.toLocaleString("vi-VN");
  };

  // add topping khi chọn
  useEffect(() => {
    if (!dataToppingChoose) return;

    const id = dataToppingChoose.Topping_id ?? dataToppingChoose.topping_id;
    const name = dataToppingChoose.topping_name ?? dataToppingChoose.Name;
    if (!id || !name) return;

    setListTopping((prev) => {
      const exists = prev.some((t) => (t.Topping_id ?? t.topping_id) === id);
      if (exists) return prev;
      return [...prev, dataToppingChoose];
    });

    // nếu topping mới, set qty mặc định = 1
    setToppingQtyMap((prev) => {
      if (prev[id]) return prev;
      return { ...prev, [id]: 1 };
    });
  }, [dataToppingChoose]);

  const handleDeleteTopping = (item) => {
    const id = item.Topping_id ?? item.topping_id;
    setListTopping((prev) =>
      prev.filter((t) => (t.Topping_id ?? t.topping_id) !== id)
    );
    setToppingQtyMap((prev) => {
      const clone = { ...prev };
      delete clone[id];
      return clone;
    });
  };

  // sizes array an toàn
  const sizesArr = useMemo(() => {
    return Array.isArray(dataProductChoose?.sizes)
      ? dataProductChoose.sizes
      : [];
  }, [dataProductChoose]);

  const resetForm = () => {
    setSizeProductId("");
    setQuantityCups(1);
    setListTopping([]);
    setToppingQtyMap({});
  };

  const handleAccept = () => {
    const selectedSize = (dataProductChoose?.sizes || []).find(
      (s) => Number(s.Size_product_id) === Number(sizeProductId)
    );

    const sizeName = selectedSize?.size_name ?? "";
    const sizePrice = Number(selectedSize?.Price ?? 0);

    const payload = {
      productCode: dataProductChoose?.Product_code,
      productName: dataProductChoose?.product_name,

      sizeProductId: Number(sizeProductId),
      sizeName,
      sizePrice, //  giá theo size

      quantityCups: Number(quantityCups),

      toppings: listTopping.map((t) => {
        const id = t.Topping_id ?? t.topping_id;
        const name = t.topping_name ?? t.Name ?? "";
        const price = Number(t.Price ?? t.price ?? 0);
        const quantity = Number(toppingQtyMap[id] ?? 1);

        return { toppingId: id, toppingName: name, price, quantity };
      }),
    };
    // console.log("ACCEPT ITEM:", payload);
    dispatch(addItemOrder(payload));
    resetForm();
  };

  return (
    <div className="order-form">
      <div className="order-form__divider" />

      <div className="item-card">
        <div className="item-card__head">
          <div className="item-card__title">#Item</div>
        </div>

        <div className="item-card__grid">
          {/* Product */}
          <div className="field">
            <div className="field__label" style={{ fontSize: "16px" }}>
              Product
            </div>
            <input
              type="text"
              className="field__input"
              value={dataProductChoose?.product_name ?? ""}
              readOnly
            />
          </div>

          {/* Size */}
          <div className="field">
            <label className="field__label">Size</label>
            <select
              className="field__input"
              value={sizeProductId}
              onChange={(e) => setSizeProductId(e.target.value)}
            >
              <option value="">-- Chọn size --</option>
              {sizesArr.map((s) => (
                <option key={s.Size_product_id} value={s.Size_product_id}>
                  {s.size_name} - {customPrice(s.Price)}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity Cups */}
          <div className="field">
            <label className="field__label">Quantity Cups</label>
            <input
              className="field__input"
              type="number"
              min="1"
              value={quantityCups}
              onChange={(e) => setQuantityCups(e.target.value)}
            />
          </div>
        </div>

        {/* Toppings list */}
        <div className="item-card__sub">
          <div className="item-card__subTitle">Toppings</div>

          {listTopping.length === 0 ? (
            <div style={{ opacity: 0.6, fontStyle: "italic" }}>
              Chưa chọn topping
            </div>
          ) : (
            listTopping.map((item) => {
              const id = item.Topping_id ?? item.topping_id;
              const name = item.topping_name ?? item.Name ?? "";
              const price = item.Price ?? item.price ?? 0;
              const qty = toppingQtyMap[id] ?? 1;

              return (
                <div className="topping-row" key={id}>
                  <input
                    className="field__input"
                    type="text"
                    value={`${name} - ${customPrice(price)}`}
                    readOnly
                  />

                  <input
                    className="field__input"
                    type="number"
                    min="1"
                    value={qty}
                    onChange={(e) =>
                      setToppingQtyMap((prev) => ({
                        ...prev,
                        [id]: Number(e.target.value || 1),
                      }))
                    }
                  />

                  <button
                    className="btn btn--danger"
                    type="button"
                    onClick={() => handleDeleteTopping(item)}
                  >
                    Xoá
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="item-card__sub">
          <button
            className="btn"
            style={{ width: "100px", margin: "0 auto" }}
            type="button"
            onClick={handleAccept}
            disabled={!sizeProductId}
            title={!sizeProductId ? "Chọn size trước" : ""}
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComponentOrderForm;
