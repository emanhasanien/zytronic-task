const SearchBar = () => {
  return (
    <div className=" dark:bg-gray-800 shadow p-4 md:p-6 flex flex-col md:flex-row gap-4 justify-between max-w-4xl mx-auto -mt-10 relative z-10 rounded bg-primary">
      <div className="flex flex-col text-white gap-2">
        <label htmlFor="check-in">Check In</label>
        <input
          type="date"
          className="border rounded px-3 py-2 flex-1"
          id="check-in"
        />
      </div>

      <div className="flex flex-col text-white gap-2">
        <label htmlFor="check-out">Check Out</label>
        <input
          type="date"
          className="border rounded px-3 py-2 flex-1"
          id="check-out"
        />
      </div>
      <div className="flex flex-col  gap-2">
        <label htmlFor="room" className="text-white">
          Room
        </label>
        <select className="border rounded px-3 py-2 flex-1 " id="room">
          <option defaultValue>Room</option>
          <option value="1">Single</option>
          <option value="2">Double</option>
          <option value="3">Triple</option>
        </select>
      </div>

       <div className="flex flex-col  gap-2">
        <label htmlFor="adults" className="text-white">
          Adults
        </label>
        <select className="border rounded px-3 py-2 flex-1 " id="adults">
          <option defaultValue>Adults</option>
          <option value="1">24-35</option>
          <option value="2">35-45</option>
          <option value="3">45-60</option>
        </select>
      </div>

      <div className="flex flex-col  gap-2">
        <label htmlFor="children" className="text-white">
          Children
        </label>
        <select className="border rounded px-3 py-2 flex-1 " id="children">
          <option defaultValue>Children</option>
          <option value="1">6-10</option>
          <option value="2">11-14</option>
     
        </select>
      </div>

      <button className="bg-yellow-500 text-white border rounded px-3 py-0">
        Check Out
      </button>
    </div>
  );
};

export default SearchBar;
