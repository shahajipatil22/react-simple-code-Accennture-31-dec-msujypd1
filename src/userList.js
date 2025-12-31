import React, { useState, useEffect, useCallback, useMemo } from 'react';
//
const API_URL = 'https://jsonplaceholder.typicode.com/users';
export default function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [show, setShow] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const result = fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Fail to fetch users');
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // }

  // serach
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  // toggle
  const toggleUsers = useCallback(() => {
    setShow((prev) => !prev);
  }, []);

  // filter

  const filteredUsers = useMemo(() => {
    return users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  return (
    <div>
      <h2> user list </h2>
      <input
        type="text"
        placeholder="search by name "
        value={search}
        onChange={handleSearch}
      />

      <button onClick={toggleUsers}>
        {show ? 'hide users' : 'Show users'}
      </button>
      {loading && <p> Loading users... </p>}
      {error && <p>Error while loading {error}</p>}

      {show && !loading && !error && (
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id}> {user.name} </li>
          ))}
        </ul>
      )}
    </div>
  );
}
