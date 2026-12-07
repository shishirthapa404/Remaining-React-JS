const notes_details = () => {
  return (
      <form
        className="flex flex-col w-full h-1/2 gap-5 justify-center items-center"
      >
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="bg-gray-300 border-2 h-25 px-3 py-2 rounded-lg w-full outline-0 font-medium focus:border-blue-500"
        />

        <textarea
          placeholder="Write Details"
          className="bg-gray-300 border-2 px-3 py-2 rounded-lg h-70 font-medium w-full outline-0 resize-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="bg-gray-300 hover:bg-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200 w-1/4"
        >
          Add Notes
        </button>
      </form>
  );
};

export default notes_details;