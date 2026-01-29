const AddItem = ({ newItem, setNewItem, handleAdd }) => {
  return (
    <div>
      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Add new item"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddItem;
