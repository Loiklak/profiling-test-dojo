import { PaymentForm } from "./case1/ErrorDisplay";
import { CustomerSearch } from "./case2/DebouncedSearch";
import { TeamRoster } from "./case3/DenseList";
import "./App.css";

function App() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
      <h1>Test Profiling Dojo</h1>
      <p>These are the components under test. Each one has a performance problem in its test suite.</p>

      <hr />
      <h2>Case 1 — Payment Form</h2>
      <PaymentForm />

      <hr />
      <h2>Case 2 — Customer Search</h2>
      <CustomerSearch />

      <hr />
      <h2>Case 3 — Team Roster</h2>
      <TeamRoster />
    </div>
  );
}

export default App;
