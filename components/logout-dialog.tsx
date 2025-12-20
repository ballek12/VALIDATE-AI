"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface LogoutDialogProps {
  collapsed?: boolean
}

export function LogoutDialog({ collapsed = false }: LogoutDialogProps) {
  const router = useRouter()

  const handleLogout = () => {
    // Ici vous pouvez ajouter la logique de deconnexion (clear tokens, etc.)
    router.push("/")
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          className={`flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Deconnexion</span>}
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-zinc-950 border-zinc-800">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-white">Confirmer la deconnexion</AlertDialogTitle>
          <AlertDialogDescription className="text-zinc-400">
            Etes-vous sur de vouloir vous deconnecter ? Vous devrez vous reconnecter pour acceder a votre compte.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800 hover:text-white">
            Annuler
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Se deconnecter
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
