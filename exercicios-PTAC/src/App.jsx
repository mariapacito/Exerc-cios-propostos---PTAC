import { useEffect, useState } from "react";
import ListaUsuarios from "./ListaUsuarios";

function App() {
  // Exercício 1
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setPosts(data.slice(0, 10));
    };
    fetchPosts();
  }, []);

  // Exercício 2
  const [comments, setComments] = useState([]);
  useEffect(() => {
    const fetchComments = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/comments?postId=1");
      const data = await res.json();
      setComments(data);
    };
    fetchComments();
  }, []);

  // Exercício 3 
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://api.reqres.in/api/users?page=2", {
        headers: {
          "x-api-key": "free_user_3HuIWm7IGI5KoTZsgaIFtnna7Fs"
        }
      });
      const data = await res.json();
      setUsers(data.data);
    };
    fetchUsers();
  }, []);

  // Exercício 4 
  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("https://api.reqres.in/api/users/5", {
        headers: {
          "x-api-key": "free_user_3HuIWm7IGI5KoTZsgaIFtnna7Fs"
        }
      });
      const data = await res.json();
      setUser(data.data);
    };
    fetchUser();
  }, []);

  return (
    <div>
      <h2>Exercício 1 — Posts</h2>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>{p.id} - {p.title}</li>
        ))}
      </ul>

      <h2>Exercício 2 — Comments</h2>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>{c.name} — {c.email}</li>
        ))}
      </ul>

      <h2>Exercício 3 — Users</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.first_name} {u.last_name} — {u.email}</li>
        ))}
      </ul>

      <h2>Exercício 4 — Usuário único</h2>
      {!user ? (
        <p>Carregando...</p>
      ) : (
        <div>
          <h1>{user.first_name} {user.last_name}</h1>
          <p>{user.email}</p>
        </div>
      )}

      <h2>Exercício 5 — ListaUsuarios</h2>
      <ListaUsuarios />
    </div>
  );
}

export default App;
