import React from "react";
import { useSelector } from "react-redux";

const Banner = () => {
  const users = useSelector((state) => state.user.value);

  return (
    <div className="w-full flex flex-col items-center py-10 px-4">
      <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-center text-gray-800">
        Users List
      </h2>

      {users.length === 0 ? (
        <p className="text-gray-500 text-center">Hozircha foydalanuvchi yo‘q</p>
      ) : (
        <ul className="w-full max-w-2xl flex flex-col gap-4">
          {users.map((item, index) => (
            <li
              key={index}
              className="bg-gray-100 p-4 rounded-lg border border-gray-300 shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2"
            >
              <p>
                <strong>Name:</strong> {item.name}
              </p>
              <p>
                <strong>Surname:</strong> {item.surname}
              </p>
              <p>
                <strong>Age:</strong> {item.age}
              </p>
              <p>
                <strong>Country:</strong> {item.country}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Banner;
