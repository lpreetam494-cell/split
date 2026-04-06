function Card({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-5 mb-6">
        <Card title="Total Balance" value="₹5000" />
        <Card title="You Owe" value="₹1200" />
        <Card title="You Are Owed" value="₹3800" />
      </div>

      {/* Activity */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">Recent Activity</h2>
        <ul className="space-y-2">
          <li>Rahul paid ₹500 for dinner</li>
          <li>You paid ₹300 for cab</li>
          <li>Amit owes you ₹200</li>
        </ul>
      </div>
    </div>
  );
}