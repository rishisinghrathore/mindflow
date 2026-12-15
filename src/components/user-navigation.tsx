import { useState } from "react"
import { Drawer } from "@base-ui/react/drawer"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"

type UserNavigationProps = { onNavigate?: (path: string) => void }

const menuItems = [
  ["/account", "Account details", "Manage your profile and preferences"],
  ["/account/password", "Change password", "Update your account password"],
  ["/account/passkey", "Add passkey", "Sign in faster and more securely"],
  ["/subscription", "Subscription & billing", "Manage your plan and payments"],
  ["/help", "Help center", "Find answers and contact support"],
] as const

export function UserNavigation({ onNavigate }: UserNavigationProps) {
  const [open, setOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [passkeyOpen, setPasskeyOpen] = useState(false)
  const navigate = (path: string) => {
    setOpen(false)
    onNavigate?.(path)
  }

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger aria-label="Open account navigation" className="user-nav-trigger">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
          <AvatarBadge />
        </Avatar>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="user-nav-backdrop" />
        <Drawer.Viewport className="user-nav-viewport">
          <Drawer.Popup className="user-nav-sheet">
            <div className="user-nav-handle" />
            <div className="user-nav-heading">
              <div><Drawer.Title className="user-nav-title">Account</Drawer.Title><Drawer.Description className="user-nav-description">Manage your account and move around Mindflow.</Drawer.Description></div>
              <Drawer.Close className="user-nav-heading-close" aria-label="Close account navigation">×</Drawer.Close>
            </div>
            <nav className="user-nav-links" aria-label="Account navigation">
              {menuItems.map(([path, label, description]) => (
                <button key={path} type="button" className="user-nav-item" onClick={() => path === "/account/password" || path === "/account/passkey" ? navigate(path) : undefined}>
                  <span className="user-nav-item-copy"><strong>{label}</strong><small>{description}</small></span>
                  <svg className="user-nav-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              ))}
            </nav>
            <button type="button" className="user-nav-close user-nav-logout-action" onClick={() => navigate("/logout")}>Log out</button>
            <Drawer.Root open={passwordOpen} onOpenChange={setPasswordOpen}>
              <Drawer.Portal>
                <Drawer.Backdrop className="user-nav-backdrop" />
                <Drawer.Viewport className="user-nav-viewport">
                  <Drawer.Popup className="user-nav-sheet password-sheet">
                    <div className="user-nav-handle" />
                    <div className="user-nav-heading"><div><Drawer.Title className="user-nav-title">Change password</Drawer.Title><Drawer.Description className="user-nav-description">Create a new password for your account.</Drawer.Description></div><Drawer.Close className="user-nav-heading-close" aria-label="Close change password">×</Drawer.Close></div>
                    <form className="password-form" onSubmit={(event) => { event.preventDefault(); setPasswordOpen(false) }}>
                      <Input type="password" placeholder="Current password" aria-label="Current password" required />
                      <Input type="password" placeholder="New password" aria-label="New password" required />
                      <Input type="password" placeholder="Confirm new password" aria-label="Confirm new password" required />
                      <button type="submit" className="user-nav-close">Save changes</button>
                    </form>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.Root>
            <Drawer.Root open={passkeyOpen} onOpenChange={setPasskeyOpen}>
              <Drawer.Portal>
                <Drawer.Backdrop className="user-nav-backdrop" />
                <Drawer.Viewport className="user-nav-viewport">
                  <Drawer.Popup className="user-nav-sheet password-sheet">
                    <div className="user-nav-handle" />
                    <Drawer.Title className="passkey-title">Sign in faster with passkeys</Drawer.Title>
                    <Drawer.Description className="passkey-description">Start using passkeys to make getting into your Trailblazer account fast and easy!</Drawer.Description>
                    <div className="passkey-actions"><Drawer.Close className="passkey-later">Maybe later</Drawer.Close><button type="button" className="passkey-create" onClick={() => setPasskeyOpen(false)}>Let's go <span aria-hidden="true">→</span></button></div>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.Root>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
