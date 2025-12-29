import { selectCategory } from "../../reducers/store";
import "./style.css";
import { useSelector } from 'react-redux'

const ComponentSidebar = () => {
    //gọi api category khi layout vừa lên 
    const listCategory = useSelector(selectCategory);
  return (
    <div className="layout-side-bar">
      <div className="brand">
        <div className="brand-logo">
          <span>LANH</span>
        </div>
        <div className="brand-name">
          LANH
          <small>TAKE AWAY</small>
        </div>
      </div>

      <div className="side-bar-filter">
        {listCategory.map((item)=>{
            return  <div className="side-bar-item" key={item.Category_id || item.Name}>
    <a href="#">{item.Name}</a>
  </div>
        })}
        <div className="side-bar-item">
          <a href="#"> menu</a>
        </div>

      </div>
    </div>
  );
};
export default ComponentSidebar;
