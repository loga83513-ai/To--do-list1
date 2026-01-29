const Content = ({ items, handleCheck, handleDelete }) => {
  return (
    <ul style={{ marginTop: 10 }}>
      {items.map((item) => (
        <li key={item.id} style={{ marginBottom: 10 }}>
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => handleCheck(item.id)}
          />
          <span
            style={{
              marginLeft: 10,
              textDecoration: item.checked ? "line-through" : "none",
            }}
          >
            {item.name}
          </span>
          <button
            style={{ marginLeft: 10 }}
            onClick={() => handleDelete(item.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Content;
