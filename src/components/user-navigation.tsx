import { useState } from "react"
import { Drawer } from "@base-ui/react/drawer"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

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
                <button key={path} type="button" className="user-nav-item" onClick={() => undefined}>
                  <span className="user-nav-item-copy"><strong>{label}</strong><small>{description}</small></span>
                  <svg className="user-nav-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              ))}
            </nav>
            <button type="button" className="user-nav-close user-nav-logout-action" onClick={() => navigate("/logout")}>Log out</button>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
