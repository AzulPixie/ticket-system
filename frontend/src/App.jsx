function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-3">
          Ticket Management
        </h1>

        <p className="text-slate-500 mb-6">
          Sistema de gestión de solicitudes e incidencias.
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
          Crear nuevo ticket
        </button>
      </div>
    </div>
  );
}

export default App;