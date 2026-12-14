import { Link } from "react-router-dom";

function home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>ร้านกระเป๋าบ้านๆ</h1>
      <p>ขายกระเป๋าแบบเรียบง่าย</p>
      <Link to="/products">
        <button>ไปหน้าสินค้า</button>
      </Link>
    </div>
  );
}

export default home;