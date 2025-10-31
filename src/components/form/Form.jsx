import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../../redux/userSlice";

const Form = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");

  const dispatch = useDispatch();

  const handle = (e) => {
    e.preventDefault();
    if (!name || !surname || !age || !country) {
      alert("Iltimos, barcha joylarni to‘ldiring!");
      return;
    }

    const user = { name, surname, age, country };
    dispatch(addUser(user));

    setName("");
    setSurname("");
    setAge("");
    setCountry("");
  };

  return (
    <div className="w-full flex justify-center items-center py-10 px-4">
      <form
        onSubmit={handle}
        className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-md bg-white border-2 border-gray-300 rounded-2xl p-6 shadow-md"
      >
        <h1 className="text-center text-2xl sm:text-3xl text-green-700 font-bold mb-6">
          Sign In
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-green-500 outline-none"
          />
          <input
            type="text"
            placeholder="Your surname"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-green-500 outline-none"
          />
          <input
            type="number"
            placeholder="Your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-green-500 outline-none"
          />
          <input
            type="text"
            placeholder="Your country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-green-500 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white font-semibold py-2 mt-6 rounded-lg hover:bg-green-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
