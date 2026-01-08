import Header from "./components/Header";
import AddLeadForm from "./components/AddLeadForm";
import LeadList from "./components/LeadList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="p-6 max-w-5xl mx-auto">
        <AddLeadForm />
        <LeadList />
      </div>
    </div>
  );
}

export default App;
