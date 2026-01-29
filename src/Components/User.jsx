// import React, { useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const User = () => {
//   const [gender, setGender] = useState("");

//   // For Gender
//   const handleGenderChange = (value) => {
//     setGender((prev) => (prev === value ? "" : value));
//   };

//   // form Submission
//   const handleFormSubmit = (e) => {
//     e.preventDefault();

//     // Get form data
//     const fName = e.target.fName.value;
//     const lName = e.target.lName.value;
//     const email = e.target.email.value;
//     const phone = e.target.phone.value;
//     const newUser = { fName, lName, email, phone, gender };

//     // Send Data to server
//     fetch("http://localhost:3000/users", {
//       method: "POST",
//       headers: {
//         "Content-type": "application/json",
//       },
//       body: JSON.stringify(newUser),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("User created:", data);
//         toast.success("User registered successfully!");

//         // Reset form and gender
//         e.target.reset();
//         setGender("");
//       })
//       .catch((err) => {
//         console.error("Error creating user:", err);
//         toast.error("Failed to register user. Try again.");
//       });
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 sm:p-8">
//       <h2 className="text-center text-2xl font-bold text-blue-700 mb-6">
//         USER REGISTRATION FORM
//       </h2>

//       {/* Toast Container */}
//       <ToastContainer position="top-center" autoClose={3000} />

//       <form onSubmit={handleFormSubmit} className="space-y-4">
//         <div className="flex flex-col sm:flex-row sm:space-x-4">
//           <input
//             type="text"
//             name="fName"
//             placeholder="First Name"
//             className="w-full mb-4 sm:mb-0 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//             required
//           />

//           <input
//             type="text"
//             name="lName"
//             placeholder="Last Name"
//             className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>

//         <input
//           type="email"
//           name="email"
//           placeholder="Email Address"
//           className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//           required
//         />

//         <input
//           type="number"
//           name="phone"
//           placeholder="Phone"
//           className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
//           required
//         />

//         {/* Gender Selection */}
//         <div>
//           <label className="block mb-2 font-medium text-gray-700">Gender</label>
//           <div className="flex space-x-6">
//             <label className="flex items-center space-x-2">
//               <input
//                 type="checkbox"
//                 name="gender"
//                 value="male"
//                 checked={gender === "male"}
//                 onChange={() => handleGenderChange("male")}
//                 className="w-4 h-4 text-blue-600 border-gray-300 rounded"
//               />
//               <span className="text-gray-700">Male</span>
//             </label>

//             <label className="flex items-center space-x-2">
//               <input
//                 type="checkbox"
//                 name="gender"
//                 value="female"
//                 checked={gender === "female"}
//                 onChange={() => handleGenderChange("female")}
//                 className="w-4 h-4 text-blue-600 border-gray-300 rounded"
//               />
//               <span className="text-gray-700">Female</span>
//             </label>
//           </div>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition cursor-pointer"
//         >
//           REGISTER NOW
//         </button>
//       </form>
//     </div>
//   );
// };

// export default User;

import { use } from "react";

function User({ usersPromise }) {
  const users = use(usersPromise);

  return (
    <div>
      {users.map((user) => (
        <h1 key={user.id}>Name: {user.name}</h1>
      ))}
    </div>
  );
}

export default User;
