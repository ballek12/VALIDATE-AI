"use client"

import { useState, useEffect } from "react"
import { Bell, Check, Trash2, Sparkles, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Notification {
  id: string
  title: string
  message: string
  type: "success" | "info" | "warning" | "analysis"
  time: string
  read: boolean
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    title: "Analyse terminee",
    message: "Votre analyse de marche 'FinTech Europe' est prete.",
    type: "analysis",
    time: "Il y a 5 min",
    read: false,
  },
  {
    id: "2",
    title: "Score ameliore",
    message: "Le score de viabilite de votre idee a augmente de 12%.",
    type: "success",
    time: "Il y a 1h",
    read: false,
  },
  {
    id: "3",
    title: "Nouveau rapport disponible",
    message: "Votre rapport mensuel est pret a etre telecharge.",
    type: "info",
    time: "Il y a 3h",
    read: true,
  },
  {
    id: "4",
    title: "Attention requise",
    message: "Un concurrent majeur a leve des fonds recemment.",
    type: "warning",
    time: "Hier",
    read: true,
  },
]

const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "success":
      return <CheckCircle className="w-5 h-5 text-emerald-500" />
    case "analysis":
      return <Sparkles className="w-5 h-5 text-[#5100fd]" />
    case "warning":
      return <AlertCircle className="w-5 h-5 text-amber-500" />
    default:
      return <TrendingUp className="w-5 h-5 text-blue-500" />
  }
}

export function NotificationPopover() {
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors">
        <Bell className="w-5 h-5" />
      </button>
    )
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#5100fd] rounded-full text-xs flex items-center justify-center text-white font-medium">
              {unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-96 p-0 bg-zinc-950 border-zinc-800"
        align="end"
        sideOffset={8}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
          <h3 className="font-semibold text-white">Notifications</h3>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                className="text-xs text-zinc-500 hover:text-white h-7 px-2"
              >
                <Check className="w-3 h-3 mr-1" />
                Tout lire
              </Button>
            )}
            {notifications.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="text-xs text-zinc-500 hover:text-red-400 h-7 px-2"
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Effacer
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-[400px]">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-zinc-500">
              <Bell className="w-10 h-10 mb-3 opacity-50" />
              <p className="text-sm">Aucune notification</p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-800">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`px-4 py-3 hover:bg-zinc-900/50 transition-colors cursor-pointer relative ${
                    !notification.read ? "bg-[#5100fd]/5" : ""
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm font-medium ${!notification.read ? "text-white" : "text-zinc-500"}`}>
                          {notification.title}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteNotification(notification.id)
                          }}
                          className="text-zinc-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm text-zinc-500 mt-0.5 line-clamp-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">{notification.time}</p>
                    </div>
                  </div>
                  {!notification.read && (
                    <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#5100fd] rounded-full" />
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}
