import User from "./Components/User";
const usersPromise = fetch("http://localhost:3000/users").then((res) =>
  res.json(),
);

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-blue-400 to-indigo-600 flex items-center justify-center p-4">
        <User usersPromise={usersPromise}></User>
      </div>
    </>
  );
}

export default App;
