"use client"

import { useState, useEffect } from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { getSupabaseClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { Loader2, Bell, Shield, Trash2, Globe, Moon, Laptop, Sun } from "lucide-react"

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    reports: true,
    marketing: false,
    updates: true,
  })

  useEffect(() => {
    const fetchPreferences = async () => {
      const supabase = getSupabaseClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const { data, error } = await supabase
        .from('notification_preferences')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') { // PGRST116 is not found
        console.error("Error fetching preferences:", error)
      } else if (data) {
        setNotifications({
          email: data.email_notifications ?? true,
          reports: data.report_notifications ?? true,
          marketing: data.marketing_notifications ?? false,
          updates: data.update_notifications ?? true,
        })
      }
      setIsLoading(false)
    }

    fetchPreferences()
  }, [])

  const handleNotificationChange = async (key: string, checked: boolean) => {
    const newNotifications = { ...notifications, [key]: checked }
    setNotifications(newNotifications)
    
    setIsSaving(true)
    const supabase = getSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return

    const { error } = await supabase
      .from('notification_preferences')
      .upsert({
        user_id: user.id,
        email_notifications: key === 'email' ? checked : notifications.email,
        report_notifications: key === 'reports' ? checked : notifications.reports,
        marketing_notifications: key === 'marketing' ? checked : notifications.marketing,
        update_notifications: key === 'updates' ? checked : notifications.updates,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' })

    if (error) {
      toast.error("Erreur lors de la mise à jour")
      setNotifications(notifications) // Revert on error
    } else {
      toast.success("Préférences mises à jour")
    }
    setIsSaving(false)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#5100fd]" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-light">Parametres</h1>
        <p className="text-zinc-400 mt-1">Gerez vos preferences d'application et de compte</p>
      </div>

      {/* Notifications */}
      <div className="relative rounded-xl border border-zinc-800 p-1">
        <GlowingEffect
          blur={0}
          borderWidth={2}
          spread={80}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative bg-zinc-950 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-zinc-900">
              <Bell className="w-5 h-5 text-[#5100fd]" />
            </div>
            <div>
              <h2 className="font-medium">Notifications</h2>
              <p className="text-sm text-zinc-400">Gerez vos preferences de notifications</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { key: "email", label: "Notifications par email", desc: "Recevez les mises a jour importantes par mail" },
              { key: "reports", label: "Rapports termines", desc: "Soyez notifie quand un rapport est pret" },
              { key: "marketing", label: "Actualites et offres", desc: "Recevez nos dernieres actualites" },
              { key: "updates", label: "Mises a jour produit", desc: "Nouvelles fonctionnalites et ameliorations" },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0"
              >
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-zinc-400">{item.desc}</p>
                </div>
                <Switch
                  checked={notifications[item.key as keyof typeof notifications]}
                  onCheckedChange={(checked) => handleNotificationChange(item.key, checked)}
                  disabled={isSaving}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="relative rounded-xl border border-zinc-800 p-1">
        <GlowingEffect
          blur={0}
          borderWidth={2}
          spread={80}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative bg-zinc-950 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-zinc-900">
              <Globe className="w-5 h-5 text-[#5100fd]" />
            </div>
            <div>
              <h2 className="font-medium">Preferences</h2>
              <p className="text-sm text-zinc-400">Personnalisez votre experience</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-zinc-300">Langue de l'interface</p>
              <div className="flex gap-2">
                {["Français", "English", "Español"].map((lang) => (
                  <button
                    key={lang}
                    className={`px-4 py-2 rounded-lg text-sm transition-all ${
                      lang === "Français"
                        ? "bg-[#5100fd] text-white"
                        : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-medium text-zinc-300">Theme</p>
              <div className="flex gap-2">
                {[
                  { name: "Sombre", icon: Moon },
                  { name: "Clair", icon: Sun },
                  { name: "Systeme", icon: Laptop },
                ].map((theme) => (
                  <button
                    key={theme.name}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                      theme.name === "Sombre"
                        ? "bg-[#5100fd] text-white"
                        : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    <theme.icon className="w-4 h-4" />
                    {theme.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="relative rounded-xl border border-red-500/20 p-1">
        <GlowingEffect
          blur={0}
          borderWidth={2}
          spread={80}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative bg-zinc-950 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-red-500/10">
              <Trash2 className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h2 className="font-medium text-red-500">Zone de danger</h2>
              <p className="text-sm text-zinc-400">Actions irreversibles pour votre compte</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-red-500/5 border border-red-500/20">
            <div>
              <p className="font-medium text-white">Supprimer le compte</p>
              <p className="text-sm text-zinc-400">Toutes vos donnees seront definitivement supprimees</p>
            </div>
            <Button
              variant="outline"
              className="border-red-500/50 text-red-500 hover:bg-red-500/10 hover:text-red-500 bg-transparent"
            >
              Supprimer
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
