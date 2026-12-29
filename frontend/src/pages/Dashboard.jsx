
import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState({
    totalReports: 0,
    totalLost: 0,
    totalFound: 0,
    totalOpen: 0,
    totalReturned: 0
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const result = await getDashboard();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    { title: "Total Reports", value: data.totalReports },
    { title: "Lost Items", value: data.totalLost },
    { title: "Found Items", value: data.totalFound },
    { title: "Open Reports", value: data.totalOpen },
    { title: "Returned Items", value: data.totalReturned }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-2">
        Campus Lost and Found Portal
      </h1>

      <p className="text-gray-600 mb-8">
        Manage and track lost and found items on campus.
      </p>

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-gray-500">{card.title}</h2>
            <p className="text-3xl font-bold mt-3">{card.value}</p>
          </div>
        ))}
      </div>

      <footer className="text-center text-gray-500 mt-12">
        Student Name: Aman | Roll Number: [Enter Your Roll Number]
      </footer>
    </div>
  );
}

export default Dashboard;
