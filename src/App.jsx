import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const endpoint = "http://localhost:3001/api/v1/user";

  const fetchData = async () => {
    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      console.log("Fetched data:", data);

      // jika responsenya berbentuk { data: [...] }
      setUsers(data.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>TESTING</h1>
      {users.length > 0 ? (
        users.map((user) => (
          <div key={user.id}>
            <p>{user.username}</p>
          </div>
        ))
      ) : (
        <p>No users found</p>
      )}
    </>
  );
};

export default App;
