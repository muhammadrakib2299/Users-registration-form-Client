import React, { useState } from "react";

const User = () => {
  const [gender, setGender] = useState("");

  const handleGenderChange = (value) => {
    setGender((prev) => (prev === value ? "" : value));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 sm:p-8">
      <h2 className="text-center text-2xl font-bold text-blue-700 mb-6">
        REGISTRATION FORM
      </h2>

      <form className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:space-x-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-full mb-4 sm:mb-0 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="City"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Country"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Gender Selection - Single Select with Checkboxes */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">Gender</label>
          <div className="flex space-x-6">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="gender"
                value="male"
                checked={gender === "male"}
                onChange={() => handleGenderChange("male")}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded"
              />
              <span className="text-gray-700">Male</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="gender"
                value="female"
                checked={gender === "female"}
                onChange={() => handleGenderChange("female")}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded"
              />
              <span className="text-gray-700">Female</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
        >
          REGISTER NOW
        </button>
      </form>
    </div>
  );
};

export default User;
