export default function Menu() {
  const menu = [
    { name: "Paneer Butter Masala", price: "₹180" },
    { name: "Veg Fried Rice", price: "₹120" },
    { name: "Veg Momos", price: "₹90" },
    { name: "Chilli Paneer", price: "₹160" }
  ]

  return (
    <section>
      <h2>Our Menu</h2>
      {menu.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>{item.price}</p>
        </div>
      ))}
    </section>
  )
}