import { useNavigate } from "react-router-dom"
import { Input } from "@/components/ui/input"

export function ChangePasswordPage() {
  const navigate = useNavigate()
  return <main className="account-page"><button className="account-page-back" onClick={() => navigate(-1)}>‹</button><section className="account-page-card"><h1>Change password</h1><p>Create a new password for your account.</p><form className="password-form" onSubmit={(event) => event.preventDefault()}><Input type="password" placeholder="Current password" aria-label="Current password" required /><Input type="password" placeholder="New password" aria-label="New password" required /><Input type="password" placeholder="Confirm new password" aria-label="Confirm new password" required /><button type="submit" className="account-page-action">Save changes</button></form></section></main>
}

