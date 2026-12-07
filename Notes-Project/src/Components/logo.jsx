const logo = () => {
  return (
    <div className="order-first flex">
      <div className="w-25 h-25 shrink-0 overflow-hidden rounded-full shadow-xl border border-gray-200 bg-[url('https://img.magnific.com/premium-vector/cute-blank-paper-notes-todo-list_642033-346.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
        <img
          className="w-20 h-20 rounded-full object-cover transition-transform duration-300 hover:scale-110"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN1F3Ahtm7K_u2VP7_aGIj2JnhjehBAiEZkm21UPUwZZlfbxF2NQbfAow&s=10"
          alt="Writing Image"
        />
      </div>
    </div>
  );
};

export default logo;
