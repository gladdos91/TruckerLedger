import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { centsToDollars } from "@/lib/money";

export default async function LoadsPage() {
  const companyId = await getDemoCompanyId();
  const loads = await prisma.load.findMany({ where: { companyId }, orderBy: { pickupDate: "desc" }, take: 50 });

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Loads</h2>
          <p>Track booked, delivered, and paid loads.</p>
        </div>
      </div>

      <div className="card">
        <form className="form" action="/api/loads" method="post">
          <div className="form-row">
            <label>Load Number<input name="loadNumber" required /></label>
            <label>Broker<input name="brokerName" /></label>
          </div>
          <div className="form-row">
            <label>Pickup Location<input name="pickupLocation" required /></label>
            <label>Delivery Location<input name="deliveryLocation" required /></label>
          </div>
          <div className="form-row">
            <label>Pickup Date<input name="pickupDate" type="date" required /></label>
            <label>Delivery Date<input name="deliveryDate" type="date" /></label>
          </div>
          <div className="form-row">
            <label>Rate<input name="rate" type="number" step="0.01" required /></label>
            <label>Status<select name="status"><option>BOOKED</option><option>PICKED_UP</option><option>DELIVERED</option><option>PAID</option><option>CANCELLED</option></select></label>
          </div>
          <div className="form-row">
            <label>Loaded Miles<input name="loadedMiles" type="number" required /></label>
            <label>Empty Miles<input name="emptyMiles" type="number" defaultValue="0" /></label>
          </div>
          <label>Notes<textarea name="notes" /></label>
          <button className="button" type="submit">Add Load</button>
        </form>
      </div>

      <div style={{ height: 16 }} />

      <div className="card">
        <table className="table">
          <thead><tr><th>Load</th><th>Broker</th><th>Route</th><th>Rate</th><th>Miles</th><th>Status</th></tr></thead>
          <tbody>
            {loads.map((load) => (
              <tr key={load.id}>
                <td>{load.loadNumber}</td>
                <td>{load.brokerName ?? ""}</td>
                <td>{load.pickupLocation} → {load.deliveryLocation}</td>
                <td>{centsToDollars(load.rateCents)}</td>
                <td>{(load.loadedMiles + load.emptyMiles).toLocaleString()}</td>
                <td>{load.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
