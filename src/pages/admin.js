function admin() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>หน้าแอดมิน</h2>
      <input type="text" placeholder="ชื่อกระเป๋า" />
      <br />
      <br />
      <input type="number" placeholder="ราคา" />
      <br />
      <br />
      <button>เพิ่มสินค้า</button>
    </div>
  );
}

export default admin;