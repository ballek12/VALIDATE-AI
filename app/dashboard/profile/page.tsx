"use client"

import { useState, useRef, useEffect } from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Camera, Mail, Shield, Smartphone, Loader2 } from "lucide-react"
import { PasswordModal } from "@/components/password-modal"
import { getSupabaseClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { ProfileSkeleton } from "@/components/skeletons"
import Image from "next/image"

export default function ProfilePage() {
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [profile, setProfile] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = getSupabaseClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) {
        console.error("Error fetching profile:", error)
        toast.error("Erreur lors du chargement du profil")
      } else {
        setProfile(data)
      }
      setIsLoading(false)
    }

    fetchProfile()
  }, [])

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Vérifier la taille du fichier (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("L'image ne doit pas dépasser 5MB")
      return
    }

    // Vérifier le type de fichier
    if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
      toast.error("Format d'image non supporté. Utilisez JPG, PNG, GIF ou WebP")
      return
    }

    setIsSaving(true)
    const supabase = getSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      toast.error("Vous devez être connecté")
      setIsSaving(false)
      return
    }

    try {
      // Supprimer l'ancienne photo si elle existe
      if (profile?.avatar_url) {
        const oldPath = profile.avatar_url.split('/').pop()
        if (oldPath) {
          await supabase.storage.from('avatars').remove([`avatars/${oldPath}`])
        }
      }

      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}-${Date.now()}.${fileExt}`
      const filePath = `avatars/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true
        })

      if (uploadError) {
        console.error("Upload error:", uploadError)
        throw new Error(uploadError.message)
      }

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath)

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id)

      if (updateError) throw updateError

      setProfile({ ...profile, avatar_url: publicUrl })
      toast.success("Photo de profil mise à jour")
    } catch (error: any) {
      console.error("Error uploading photo:", error)
      toast.error(error.message || "Erreur lors de l'upload de la photo")
    } finally {
      setIsSaving(false)
    }
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    const supabase = getSupabaseClient()
    
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: profile.full_name,
        company_name: profile.company_name,
        role: profile.role,
        phone: profile.phone
      })
      .eq('id', profile.id)

    if (error) {
      toast.error("Erreur lors de la mise à jour")
    } else {
      toast.success("Profil mis à jour")
    }
    setIsSaving(false)
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click()
  }

  if (isLoading) {
    return <ProfileSkeleton />
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-light">Mon Profil</h1>
        <p className="text-zinc-400 mt-1">Gerez vos informations personnelles et la securite de votre compte</p>
      </div>

      {/* Profile Section */}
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
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-zinc-900">
              <User className="w-5 h-5 text-[#5100fd]" />
            </div>
            <div>
              <h2 className="font-medium text-lg">Informations Personnelles</h2>
              <p className="text-sm text-zinc-400">Mettez a jour vos coordonnees</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative group mx-auto md:mx-0">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                className="hidden"
              />
              {profile?.avatar_url ? (
                <div className="w-32 h-32 rounded-full border-4 border-zinc-900 shadow-xl overflow-hidden">
                  <Image
                    src={profile.avatar_url}
                    alt="Photo de profil"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#5100fd] to-[#7c3aed] flex items-center justify-center text-3xl font-bold border-4 border-zinc-900 shadow-xl">
                  {profile?.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || '??'}
                </div>
              )}
              <button 
                onClick={handleCameraClick}
                className="absolute bottom-0 right-0 p-2 rounded-full bg-[#5100fd] text-white border-2 border-zinc-950 hover:bg-[#6610ff] transition-colors shadow-lg"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="flex-1 w-full space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-zinc-300 ml-1">Nom complet</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <Input
                      id="fullName"
                      value={profile?.full_name || ""}
                      onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                      className="pl-10 bg-zinc-900 border-zinc-800 text-white focus:border-[#5100fd] focus:ring-[#5100fd] h-11"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-zinc-300 ml-1">Entreprise</Label>
                  <Input
                    id="company"
                    value={profile?.company_name || ""}
                    onChange={(e) => setProfile({ ...profile, company_name: e.target.value })}
                    className="bg-zinc-900 border-zinc-800 text-white focus:border-[#5100fd] focus:ring-[#5100fd] h-11"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-300 ml-1">Adresse Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    id="email"
                    type="email"
                    value={profile?.email || ""}
                    disabled
                    className="pl-10 bg-zinc-900 border-zinc-800 text-white focus:border-[#5100fd] focus:ring-[#5100fd] h-11 opacity-50 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-zinc-300 ml-1">Numero de Telephone</Label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    id="phone"
                    type="tel"
                    value={profile?.phone || ""}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="pl-10 bg-zinc-900 border-zinc-800 text-white focus:border-[#5100fd] focus:ring-[#5100fd] h-11"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button 
                  type="submit"
                  disabled={isSaving}
                  className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg px-8 h-11 transition-all hover:scale-105 active:scale-95"
                >
                  {isSaving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                  Sauvegarder les modifications
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Account Security Section */}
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
              <Shield className="w-5 h-5 text-[#5100fd]" />
            </div>
            <div>
              <h2 className="font-medium text-lg">Securite du Compte</h2>
              <p className="text-sm text-zinc-400">Gerez vos preferences de securite</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors">
              <div>
                <p className="font-medium">Mot de passe</p>
                <p className="text-sm text-zinc-400">Derniere modification il y a 3 mois</p>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setShowPasswordModal(true)}
                className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
              >
                Modifier
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors">
              <div>
                <p className="font-medium">Double Authentification (2FA)</p>
                <p className="text-sm text-zinc-400">Ajoutez une couche de securite supplementaire</p>
              </div>
              <Button variant="outline" className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800">
                Configurer
              </Button>
            </div>
          </div>
        </div>
      </div>

      <PasswordModal open={showPasswordModal} onOpenChange={setShowPasswordModal} />
    </div>
  )
}
