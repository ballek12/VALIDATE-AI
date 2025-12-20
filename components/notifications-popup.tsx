"use client"

import { useState } from "react"
import { Bell, Check, Trash2, X, Sparkles, FileText, TrendingUp, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Notification {
  id: string
  type: "analysis" | "report" | "alert" | "success"
  title: string
  message: string
  time: string
  read: boolean
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "analysis",
    title: "Analyse terminée",
    message: "L'analyse de votre idée « App de livraison » est prête.",
    time: "Il y a 5 min",
    read: false,
  },
  {
    id: "2",
    type: "report",
    title: "Nouveau rapport disponible",
    message: "Votre rapport mensuel de performance est disponible.",
    time: "Il y a 2h",
    read: false,
  },
  {
    id: "3",
    type: "success",
    title: "Idée sauvegardée",
    message: "Votre idée a été sauvegardée avec succès.",
    time: "Hier",
    read: true,
  },
  {
    id: "4",
    type: "alert",
    title: "Mise à jour importante",
    message: "De nouvelles fonctionnalités sont disponibles.",
    time: "Il y a 3 jours",
    read: true,
  },
]

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "analysis":
      return <Sparkles className="w-4 h-4 text-[#5100fd]" />
    case "report":
      return <FileText className="w-4 h-4 text-blue-500" />
    case "success":
      return <TrendingUp className="w-4 h-4 text-emerald-500" />
    case "alert":
      return <AlertCircle className="w-4 h-4 text-amber-500" />
    default:
      return <Bell className="w-4 h-4 text-zinc-400" />
  }
}

export function NotificationsPopup() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [open, setOpen] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#5100fd] rounded-full" />
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="bg-zinc-950 border-zinc-800 text-white sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-medium">Notifications</DialogTitle>
            <DialogDescription className="sr-only">
              Consultez vos dernieres notifications et mises a jour.
            </DialogDescription>
            {notifications.length > 0 && (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs text-zinc-400 hover:text-white hover:bg-zinc-800"
                >
                  <Check className="w-3 h-3 mr-1" />
                  Tout lire
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                  className="text-xs text-zinc-400 hover:text-red-400 hover:bg-zinc-800"
                >
                  <Trash2 className="w-3 h-3 mr-1" />
                  Effacer
                </Button>
              </div>
            )}
          </div>
        </DialogHeader>

        <div className="mt-4 max-h-[400px] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell className="w-12 h-12 text-zinc-700 mb-4" />
              <p className="text-zinc-400">Aucune notification</p>
              <p className="text-sm text-zinc-500 mt-1">
                Vous êtes à jour !
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`group relative p-4 rounded-lg border transition-all cursor-pointer ${
                    notification.read
                      ? "bg-zinc-900/50 border-zinc-800/50"
                      : "bg-zinc-900 border-zinc-700"
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-medium ${notification.read ? "text-zinc-400" : "text-white"}`}>
                          {notification.title}
                        </p>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-[#5100fd] rounded-full flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-zinc-500 mt-1 line-clamp-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-zinc-600 mt-2">
                        {notification.time}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteNotification(notification.id)
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-zinc-800 rounded transition-all"
                    >
                      <X className="w-4 h-4 text-zinc-500 hover:text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
