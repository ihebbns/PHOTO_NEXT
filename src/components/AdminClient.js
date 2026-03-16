"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminClient() {
  const router = useRouter();
  const [clients, setClients] = useState([]);
  const [isOpen, setIsOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const clientsPerPage = 20;

  async function loadData() {
    const [clientsResponse, reservationStateResponse] = await Promise.all([
      fetch("/api/clients", { cache: "no-store" }),
      fetch("/api/admin/auth/reservation-state", { cache: "no-store" }),
    ]);

    const clientsData = await clientsResponse.json();
    const reservationStateData = await reservationStateResponse.json();

    setClients(Array.isArray(clientsData) ? clientsData : []);
    setIsOpen(Boolean(reservationStateData.isOpen));
    setLoading(false);
  }

  useEffect(() => {
    const runLoad = () => {
      void loadData();
    };

    const timer = setTimeout(runLoad, 0);
    const interval = setInterval(runLoad, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const filteredClients = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return clients.filter(
      (client) =>
        client.name.toLowerCase().includes(query) || client.num.toLowerCase().includes(query),
    );
  }, [clients, searchTerm]);

  const indexOfFirstClient = (currentPage - 1) * clientsPerPage;
  const indexOfLastClient = indexOfFirstClient + clientsPerPage;
  const currentClients = filteredClients.slice(indexOfFirstClient, indexOfLastClient);
  const totalPages = Math.ceil(filteredClients.length / clientsPerPage);

  async function handleDelete(id) {
    await fetch(`/api/clients/${id}`, { method: "DELETE" });
    await loadData();
  }

  async function handleToggle() {
    await fetch("/api/admin/auth/toggle-reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isOpen: !isOpen }),
    });

    await loadData();
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return <div className="admin-dashboard"><div className="admin-shell">Loading...</div></div>;
  }

  return (
    <main className="admin-dashboard">
      <section className="admin-shell">
        <div className="admin-toolbar">
          <div>
            <h1 className="admin-title">Admin Dashboard</h1>
            <p className="admin-subtitle">Manage clients and reservation state</p>
          </div>
          <div className="admin-actions">
            <button
              className={`reservation-button ${isOpen ? "close-button" : "open-button"}`}
              onClick={handleToggle}
            >
              {isOpen ? "Close Reservation" : "Open Reservation"}
            </button>
            <button onClick={handleLogout} className="admin-logout-btn">
              Logout
            </button>
          </div>
        </div>

        <div className="admin-stats-row">
          <div className="admin-stat-card">
            <span>Total Clients</span>
            <strong>{clients.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Filtered</span>
            <strong>{filteredClients.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Page</span>
            <strong>
              {totalPages === 0 ? 0 : currentPage} / {totalPages}
            </strong>
          </div>
        </div>

        <div className="search-container admin-search-container">
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by name or num"
            className="admin-search-input"
          />
          <button onClick={() => setSearchTerm("")} className="admin-clear-btn">
            Clear
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="client-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone Number</th>
                <th>Reservation Number</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentClients.map((client) => (
                <tr key={client.id}>
                  <td>{client.name}</td>
                  <td>{client.num}</td>
                  <td>{client.reservationNumber}</td>
                  <td>
                    <button onClick={() => handleDelete(client.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {currentClients.length === 0 && (
                <tr>
                  <td colSpan="4">No clients found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination admin-pagination">
          <button
            onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : 1)}
            disabled={currentPage === 1}
          >
            <i className="fas fa-chevron-left" />
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {
            const startPage = currentPage > 3 ? currentPage - 2 : 1;
            const endPage = Math.min(startPage + 4, totalPages);
            if (pageNumber < startPage || pageNumber > endPage) {
              return null;
            }

            return (
              <button
                key={pageNumber}
                onClick={() => setCurrentPage(pageNumber)}
                className={currentPage === pageNumber ? "active" : ""}
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages || 1)}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      </section>
    </main>
  );
}
