export default function SettingsPage() {
  return (
    <>
      <div className="page-header"><div><h2>Settings</h2><p>Company, trucks, auth, billing, and storage settings will live here.</p></div></div>
      <div className="grid grid-2">
        <div className="card"><h3>Next Build Step</h3><p>Add real authentication and connect every record to the logged in user&apos;s company.</p></div>
        <div className="card"><h3>Railway Setup</h3><p>Use separate Railway environments for staging and production, each with its own PostgreSQL database.</p></div>
        <div className="card"><h3>Receipt Storage</h3><p>Use Cloudflare R2 or S3 compatible storage for receipt files. PostgreSQL should store receipt metadata only.</p></div>
        <div className="card"><h3>Paid Plans</h3><p>Stripe subscriptions can be added after the core workflow is stable.</p></div>
      </div>
    </>
  );
}
