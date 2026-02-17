import React, { useState } from 'react';
import type { User } from './types';

const INITIAL_DATA: User[] = [
  { name: 'Alice', email: 'alice@mail.com', age: 25 },
  { name: 'Bob', email: 'bob@mail.com', age: 30 },
  { name: 'Clara', email: 'clara@mail.com', age: 22 },
  { name: 'David', email: 'david@mail.com', age: 35 },
  { name: 'Eva', email: 'eva@mail.com', age: 28 }
];

const SearchApp = () => {
  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] =
    useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const term = event.target.value;
    setSearchTerm(term);

    setFilteredUsers(
      users.filter((u) =>
        u.name.toLowerCase().includes(term.toLowerCase())
      )
    );
  };

  const handleClear = () => {
    setSearchTerm('');
    setFilteredUsers(users);
  };

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search by name"
      />

      <button onClick={handleClear}>Clear</button>

      {filteredUsers.length === 0 && (
        <p>No results found</p>
      )}

      <ul>
        {filteredUsers.map((user) => (
          <li key={user.email}>
            {user.name} ({user.age})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchApp;
