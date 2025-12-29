import { useEffect } from 'react';
import { apiBranch, apiCategory, apiProduct, apiStaff, apiTopping, refreshToken } from '../../axios/api';
import { setBranch } from '../../reducers/slices/branchSlice';
import { setCategory } from '../../reducers/slices/categorySlice';
import { setStaff } from '../../reducers/slices/staffSlice';
import { setTopping } from '../../reducers/slices/toppingSlice';
import ComponentSidebar from '../sidebar/ComponentSidebar';
import './layout.css';
import { useDispatch, useSelector } from 'react-redux'
import { selectBranch, selectCategory, selectProduct, selectStaff, selectTopping } from '../../reducers/store';
import { setProduct } from '../../reducers/slices/productSlice';
import ComponentContent from '../content/ComponentContent';
import ComponentOrder from '../content/order/ComponentOrder';

const ComponentLayout=()=>{
    const dispatch = useDispatch();
    // staff
  const apiAllStaff = async () => {
    try {
      const res = await apiStaff.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setStaff(res.data));
    } catch (error) {
      if (error.response?.status === 401) {
  await apiRefreshOnce();
  // rồi retry lại fetch (hoặc gọi lại fetchAll)
}
    }
  };
  // branch
  const apiGetAllBranch = async () => {
    try {
      const res = await apiBranch.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setBranch(res.data));
    } catch (error) {
      console.log(error);
        if (error.response?.status === 401) {
        await apiRefreshOnce();
        // rồi retry lại fetch (hoặc gọi lại fetchAll)
        }
    }
  };
  // categories
  const apiGetAllCategory = async () => {
    try {
      const res = await apiCategory.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setCategory(res.data));
    } catch (error) {
      console.log(error);
      if (error.response?.status === 401) {
        await apiRefreshOnce();
        // rồi retry lại fetch (hoặc gọi lại fetchAll)
        }
    }
  };
  // topping
  const apiGetAllTopping = async () => {
    try {
      const res = await apiTopping.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setTopping(res.data));
    } catch (error) {
      console.log(error);
      if (error.response?.status === 401) {
        await apiRefreshOnce();
        // rồi retry lại fetch (hoặc gọi lại fetchAll)
        }
    }
  };
  // product
  const groupProductsWithSizes = (rows = []) => {
    const map = new Map();

    for (const r of rows) {
      const code = r.Product_code;

      if (!map.has(code)) {
        map.set(code, {
          Product_code: r.Product_code,
          product_name: r.product_name,
          category_name: r.category_name,
          sizes: [],
        });
      }

      map.get(code).sizes.push({
        Size_product_id: r.Size_product_id,
        Size_id: r.Size_id,
        size_name: r.size_name,
        Volume: r.Volume,
        Price: Number(r.Price), // nếu muốn number
      });
    }

    // nếu muốn sort size (M trước L) theo Size_id
    return Array.from(map.values()).map((p) => ({
      ...p,
      sizes: p.sizes.sort((a, b) => a.Size_id - b.Size_id),
    }));
  };
  const apiAllProduct = async () => {
    try {
      const res = await apiProduct.get("/get-product-attach-size", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const convert = groupProductsWithSizes(res.data);
      dispatch(setProduct(convert));
    } catch (error) {
     if (error.response?.status === 401) {
        await apiRefreshOnce();
        // rồi retry lại fetch (hoặc gọi lại fetchAll)
        }
    }
  };
// refresh
let refreshingPromise = null;

const apiRefreshOnce = () => {
  if (!refreshingPromise) {
    refreshingPromise = apiRefresh()
      .finally(() => { refreshingPromise = null; });
  }
  return refreshingPromise;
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
      const { accessToken, refreshToken: newRefreshToken } = res.data;
      // lưu lại token mới
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("refreshToken", newRefreshToken);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
    apiAllStaff();
    apiGetAllBranch();
    apiGetAllCategory();
    apiGetAllTopping();
    apiAllProduct();
  },[]);

  // const staff = useSelector(selectStaff);
  // const category = useSelector(selectCategory);
  // const branch = useSelector(selectBranch);
  // const topping = useSelector(selectTopping);
  // const product = useSelector(selectProduct);
  // console.log(staff);
  // console.log(category);
  // console.log(branch);
  // console.log(topping);
  // console.log(product);
  
  

    return <div className="layout">
        <div className ="side-bar">
            <ComponentSidebar/>
        </div>
        <div className="content">
            <ComponentContent/>
        </div>
        <div className="order">
          <ComponentOrder/>
        </div>
    </div>
}
export default ComponentLayout;