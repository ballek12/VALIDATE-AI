"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  User,
  Zap,
  MessageSquare,
  LogOut,
  ChevronDown,
  HelpCircle,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { SubscriptionModal } from "./subscription-modal"
import { FeedbackModal } from "./feedback-modal"
import { useUser } from "@/context/user-context"

export function UserMenu() {
  const router = useRouter()
  const { currentPlan, profilePhoto } = useUser()
  const [mounted, setMounted] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center gap-3 px-2 py-1.5 rounded-lg border border-transparent">
        <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse" />
        <div className="hidden md:block">
          <div className="w-20 h-4 bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <Button 
          onClick={() => setShowUpgradeModal(true)}
          className="hidden sm:flex bg-[#5100fd] hover:bg-[#6610ff] text-white text-xs font-medium h-8 px-3 rounded-full gap-1.5 transition-all active:scale-95 shadow-lg shadow-[#5100fd]/20"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          Upgrade
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-zinc-900 cursor-pointer transition-colors border border-transparent hover:border-zinc-800 group">
              {profilePhoto ? (
                <div className="w-8 h-8 rounded-full overflow-hidden shadow-lg shadow-[#5100fd]/20 group-hover:shadow-[#5100fd]/40 transition-all">
                  <Image
                    src={profilePhoto}
                    alt="Photo de profil"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#5100fd] to-[#7c3aed] flex items-center justify-center text-sm font-medium text-white shadow-lg shadow-[#5100fd]/20 group-hover:shadow-[#5100fd]/40 transition-all">
                  JD
                </div>
              )}
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-white leading-none">Jean Dupont</p>
                <p className="text-xs text-zinc-500 mt-1">Plan {currentPlan}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-zinc-950 border-zinc-800 text-white p-1.5 shadow-2xl">
            <DropdownMenuLabel className="font-normal px-2 py-2">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none text-white">Jean Dupont</p>
                <p className="text-xs leading-none text-zinc-500">jean.dupont@example.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-zinc-800/50 my-1.5" />
            <DropdownMenuItem 
              className="hover:bg-zinc-900 focus:bg-zinc-900 cursor-pointer rounded-md py-2 px-2.5 transition-colors"
              onClick={() => router.push("/dashboard/profile")}
            >
              <User className="mr-2.5 h-4 w-4 text-zinc-400" />
              <span>Profil</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="hover:bg-zinc-900 focus:bg-zinc-900 cursor-pointer rounded-md py-2 px-2.5 transition-colors"
              onClick={() => router.push("/dashboard/billing")}
            >
              <Zap className="mr-2.5 h-4 w-4 text-[#5100fd]" />
              <span>Facturation</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="hover:bg-zinc-900 focus:bg-zinc-900 cursor-pointer rounded-md py-2 px-2.5 transition-colors"
              onClick={() => router.push("/dashboard/support")}
            >
              <HelpCircle className="mr-2.5 h-4 w-4 text-zinc-400" />
              <span>Support</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="hover:bg-zinc-900 focus:bg-zinc-900 cursor-pointer rounded-md py-2 px-2.5 transition-colors"
              onClick={() => setShowFeedbackModal(true)}
            >
              <MessageSquare className="mr-2.5 h-4 w-4 text-zinc-400" />
              <span>Feedback</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-zinc-800/50 my-1.5" />
            <DropdownMenuItem 
              className="hover:bg-zinc-900 focus:bg-zinc-900 cursor-pointer text-red-400 focus:text-red-400 rounded-md py-2 px-2.5 transition-colors"
              onClick={() => setShowLogoutDialog(true)}
            >
              <LogOut className="mr-2.5 h-4 w-4" />
              <span>Deconnexion</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent className="bg-zinc-950 border-zinc-800 rounded-2xl p-6">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-medium text-white">Confirmer la deconnexion</AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-base">
              Etes-vous sur de vouloir vous deconnecter ? Vous devrez vous reconnecter pour acceder a votre compte.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 gap-3">
            <AlertDialogCancel className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800 hover:text-white rounded-xl h-11 px-6 font-medium transition-colors">
              Annuler
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white border-none rounded-xl h-11 px-6 font-medium transition-all active:scale-95"
            >
              Se deconnecter
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <SubscriptionModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} />
      <FeedbackModal open={showFeedbackModal} onOpenChange={setShowFeedbackModal} />
    </>
  )
}
