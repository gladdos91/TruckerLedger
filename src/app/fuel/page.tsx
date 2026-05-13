import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { centsToDollars } from "@/lib/money";

export default async function FuelPage() {
  const companyId = await getDemoCompanyId();
  const entries = await prisma.fuelEntry.findMany({ where: { companyId }, orderBy: { date: "desc" }, take: 75 });

  return (
    <>
      <div className="page-header"><div><h2>Fuel</h2><p>Track gallons, cost, odometer, and MPG.</p></div></div>
      <div className="card">
        <form className="form" action="/api/fuel" method="post">
          <div className="form-row"><label>Date<input name="date" type="date" required /></label><label>Vendor<input name="vendor" required /></label></div>
          <div className="form-row"><label>Location<input name="location" /></label><label>Odometer<input name="odometerMiles" type="number" required /></label></div>
          <div className="form-row"><label>Gallons<input name="gallons" type="number" step="0.001" required /></label><label>Price Per Gallon<input name="pricePerGallon" type="number" step="0.001" required /></label></div>
          <label>Notes<textarea name="notes" /></label>
          <button className="button" type="submit">Add Fuel</button>
        </form>
      </div>
      <div style={{ height: 16 }} />
      <div className="card">
        <table className="table"><thead><tr><th>Date</th><th>Vendor</th><th>Gallons</th><th>Total</th><th>Odometer</th></tr></thead><tbody>
          {entries.map((entry) => <tr key={entry.id}><td>{entry.date.toLocaleDateString()}</td><td>{entry.vendor}</td><td>{entry.gallons.toString()}</td><td>{centsToDollars(entry.totalCostCents)}</td><td>{entry.odometerMiles.toLocaleString()}</td></tr>)}
        </tbody></table>
      </div>
    </>
  );
}
