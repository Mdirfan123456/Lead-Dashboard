import { useDispatch, useSelector } from "react-redux";
import { updateStatus } from "../features/leads/leadSlice";

const LeadList = () => {
  const leads = useSelector((state) => state.leads.leads);
  const dispatch = useDispatch();

  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2">Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead.id} className="border-t text-center">
            <td className="p-2">{lead.name}</td>
            <td>{lead.email}</td>
            <td>{lead.phone}</td>
            <td>
              <select
                value={lead.status}
                onChange={(e) =>
                  dispatch(updateStatus({ id: lead.id, status: e.target.value }))
                }
                className="border p-1 rounded"
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Converted</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default LeadList;
