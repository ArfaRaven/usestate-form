import { useState } from "react";

function UserForm() {

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    groupCode: "",
    email: ""
  });

  const [users, setUsers] = useState([]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddUser = () => {
    setUsers([...users, formData]);

    setFormData({
      name: "",
      surname: "",
      groupCode: "",
      email: ""
    });
  };

  return (
    <div>

      <h2>Форма користувача</h2>

      <input
        type="text"
        name="name"
        placeholder="Ім'я"
        value={formData.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="surname"
        placeholder="Прізвище"
        value={formData.surname}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="groupCode"
        placeholder="Код групи"
        value={formData.groupCode}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleAddUser}>Додати</button>

      <h3>Список користувачів:</h3>

      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.name} {user.surname} | {user.groupCode} | {user.email}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default UserForm;