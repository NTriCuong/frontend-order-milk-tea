import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./style.css";
import {
  selectBranch,
  selectOrder,
  selectStaff,
} from "../../../reducers/store";
import { apiOrder, refreshToken } from '../../../axios/api';
import { clearOrder } from "../../../reducers/slices/orderItem";

const ComponentOrder = () => {
    const dispatch = useDispatch();
  const [branch, setBranch] = useState(0);
  const [staff, setStaff] = useState("");
  const [listStaff, setListStaff] = useState([]);

  const listStaffData = useSelector(selectStaff);
  const listBranch = useSelector(selectBranch);
  const listItemOrder = useSelector(selectOrder);

  // lọc tất cả nhân viên thuộc chi nhánh
  const filterStaffByBranch = (branchId, listStaff = []) => {
    const id = Number(branchId);
    if (!Number.isFinite(id) || id === 0) return []; // 0 = chưa chọn chi nhánh

    return (Array.isArray(listStaff) ? listStaff : []).filter(
      (s) => Number(s.Branch_id) === id
    );
  };
  // api thêm đơn hàng
   const apiCreateOrder = async () => {
  try {
    const payload = {
      branchId: Number(branch),
      createByStaff: staff,
      items: listItemOrder,
    };

    await apiOrder.post("", payload, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
      },
    });

    // tuỳ backend bạn trả gì, cứ coi status 200/201 là OK
    return true;
  } catch (error) {
    if (error.response?.status === 401) {
      await apiRefresh();

      // retry lại sau khi refresh token
      try {
        const payload = {
          branchId: Number(branch),
          createByStaff: staff,
          items: listItemOrder,
        };

        await apiOrder.post("", payload, {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
          },
        });

        return true;
      } catch (e2) {
        console.log(e2);
        return false;
      }
    }
    console.log(error);
    return false;
  }
};

  
   const apiRefresh = async () => {
    const userStr = sessionStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;

    const userName = user?.userName;
    try {
      const res = await refreshToken.post(
        "",
        { userName },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("refreshToken")}`,
          },
        }
      );
      const { accessToken, refreshToken } = res.data;
      // lưu lại token mới
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("refreshToken", refreshToken);
    } catch (error) {
      console.log(error);
    }
  };
  const handleOrder = () => {
if (Number(branch) === 0) return alert("Vui lòng chọn chi nhánh");
  if (!staff) return alert("Vui lòng chọn nhân viên");
  if (!listItemOrder?.length) return alert("Chưa có item nào");

  const ok = apiCreateOrder();
  if (ok) {
    alert("Thêm thành công");
    resetForm();
  } else {
    alert("Thêm thất bại");
  }
    
  };
  const resetForm = () => {
  setBranch(0);
  setStaff("");
  setListStaff([]);
  dispatch(clearOrder()); // ✅ xoá listItemOrder trong redux
};


  const handleChooseBranch = (e) => {
    setBranch(e.target.value);
    setListStaff(filterStaffByBranch(e.target.value, listStaffData));
  };
  // tổng tiền của order item
  const calcItemTotal = (item) => {
    const cups = Number(item.quantityCups || 0);
    const base = Number(item.sizePrice || 0) * cups;

    const toppingTotal = (item.toppings ?? []).reduce((sum, t) => {
      const tpPrice = Number(t.price || 0);
      const tpQty = Number(t.quantity || 0);
      return sum + tpPrice * tpQty * cups;
    }, 0);

    return base + toppingTotal;
  };
  // tổng toàn bộ bill
  const orderTotal = (listItemOrder ?? []).reduce(
    (sum, item) => sum + calcItemTotal(item),
    0
  );

  // custom giá hiển thị
  const customPrice = (value) => {
    const n = Number(String(value).replace(/[^\d-]/g, ""));
    if (!Number.isFinite(n)) return "0";
    return n.toLocaleString("vi-VN");
  };

  return (
    <div className="order-form">
      <div className="order-form__divider ">
        <div className="item-card">
          <div className="item-card__head" style={{ marginBottom: "20px" }}>
            <div className="item-card__title" style={{ fontWeight: "800" }}>
              Order detail
            </div>
          </div>

          {/* card */}
          {listItemOrder.map((item, idx) => {
            const itemTotal = calcItemTotal(item);

            return (
              <div key={idx}>
                <div className="item-card__title" style={{ fontWeight: "500" }}>
                  #{idx + 1} {item.productName}
                </div>

                <div className="order-row">
                  <div>{item.quantityCups}</div>
                  <div>
                    {item.sizeName} - {customPrice(item.sizePrice)}
                  </div>
                  <div className="order-total">{customPrice(itemTotal)}</div>
                </div>

                {(item?.toppings ?? []).map((t, tIdx) => (
                  <div className="order-row" key={t.toppingId ?? tIdx}>
                    <div>
                      + {t.quantity} {t.toppingName} - {customPrice(t.price)}
                    </div>
                  </div>
                ))}

                <hr />
              </div>
            );
          })}

          {/*  tổng */}
          <div className="order-row">
            <div>Tổng cộng</div>
            <div className="order-total">{customPrice(orderTotal)}</div>
          </div>
          {/* form thông tin */}
          <form>
            <select
              className="field__input"
              style={{ marginBottom: "5px" }}
              value={branch}
              onChange={(e) => handleChooseBranch(e)}
            >
              <option value={0}>-- Chọn chi nhánh --</option>
              {listBranch.map((item) => {
                return <option value={item.Branch_id}> {item.Adress}</option>;
              })}
            </select>

            <select
              className="field__input"
              value={staff}
              onChange={(e) => {
                setStaff(e.target.value);
              }}
            >
              <option value={""}>-- Chọn nhân viên --</option>
              {listStaff.map((item) => {
                return (
                  <option value={item.Staff_code}>{item.Full_name}</option>
                );
              })}
            </select>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "15px",
              }}
            >
              <button
                className="btn"
                style={{ width: "100px" }}
                type="button"
                onClick={handleOrder}
              >
                Xác nhận
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default ComponentOrder;
