import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleSubmit = async () => {
        try {
            await API.post("/auth/register", form);
            alert("Registered Successfully");
            navigate("/");
        } catch (err) {
            alert("Error registering");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-r from-green-400 to-blue-500">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
                <h2 className="text-2xl font-bold mb-6 text-center">Create Account 🚀</h2>

                <input
                    className="w-full mb-3 p-2 border rounded focus:ring-2 focus:ring-green-400"
                    placeholder="Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    className="w-full mb-3 p-2 border rounded focus:ring-2 focus:ring-green-400"
                    placeholder="Email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                    className="w-full mb-4 p-2 border rounded focus:ring-2 focus:ring-green-400"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <button
                    className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 transition"
                    onClick={handleSubmit}
                >
                    Register
                </button>

                <p className="text-sm mt-4 text-center">
                    Already have an account?{" "}
                    <Link to="/" className="text-blue-500 font-semibold">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;