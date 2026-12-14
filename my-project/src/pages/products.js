function products() {
  const bags = [
    { id: 1, name: "กระเป๋าผ้า", price: 120 },
    { id: 2, name: "กระเป๋าเป้", price: 350 },
    { id: 3, name: "กระเป๋าคาดเอว", price: 190 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>หน้าสินค้า</h2>
      {bags.map((bag) => (
        <div key={bag.id} style={{ border: "1px solid #000", padding: "10px", marginBottom: "10px", width: "200px" }}>
          <p>{bag.name}</p>
          <p>{bag.price} บาท</p>
          <button>ใส่ตะกร้า</button>
        </div>
      ))}
    </div>
  );
}

export default products;