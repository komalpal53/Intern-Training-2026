import DataList from './features/data/DataList';

function App() {
  return (
    <main className="app-shell">
      <header>
        <h1>CRUD App</h1>
        <p>Static data is loaded from <code>public/data.json</code> using Axios.</p>
      </header>
      <DataList />
    </main>
  );
}

export default App;
