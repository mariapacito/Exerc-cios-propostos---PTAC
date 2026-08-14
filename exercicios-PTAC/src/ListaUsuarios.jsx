import { useEffect, useState } from "react";

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://api.reqres.in/api/users?page=1", {
        headers: {
          "x-api-key": "free_user_3HuIWm7IGI5KoTZsgaIFtnna7Fs"
        }
      });
      const data = await res.json();
      setUsuarios(data.data);
    };
    fetchUsers();
  }, []);

  return (
    <ul>
      {usuarios.map((u) => (
        <li key={u.id}>{u.first_name} {u.last_name}</li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;
