import User from "./components/user";
import UserForm from "./components/userForm";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>User Profile</h1>
      <User />
      <UserForm />
    </div>
  );
}
