import { PaymentForm } from "./case1/ErrorDisplay";
import { TeamRoster } from "./case2/DenseList";
import { CustomerSearch } from "./case3/DebouncedSearch";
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
      <h2>Case 2 — Team Roster</h2>
      <TeamRoster />

      <hr />
      <h2>Case 3 — Customer Search</h2>
      <CustomerSearch />
    </div>
  );
}

export default App;
