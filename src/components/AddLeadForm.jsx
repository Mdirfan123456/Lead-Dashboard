import { useState } from "react";
import { useDispatch } from "react-redux";
import { addLead } from "../features/leads/leadSlice";

const AddLeadForm = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    status: "New",
  });

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(addLead({ id: Date.now(), ...form }));
    setForm({ name: "", email: "", phone: "", status: "New" });
  };

  return (
    <form onSubmit={submitHandler} className="bg-white p-4 shadow rounded mb-4 flex gap-2">
      <input className="border p-2 w-full" placeholder="Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="border p-2 w-full" placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="border p-2 w-full" placeholder="Phone" value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <button className="bg-green-600 text-white px-4 rounded">
        Add Lead
      </button>
    </form>
  );
};

export default AddLeadForm;
