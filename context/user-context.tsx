"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { getSupabaseClient } from "@/lib/supabase/client"

type PlanType = "Gratuit" | "Pro" | "Enterprise"

interface UserContextType {
  currentPlan: PlanType
  setCurrentPlan: (plan: PlanType) => void
  profilePhoto: string | null
  setProfilePhoto: (photo: string | null) => void
  usage: {
    ideas_count: number
    market_analyses_count: number
  }
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [currentPlan, setCurrentPlan] = useState<PlanType>("Gratuit")
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
  const [usage, setUsage] = useState({ ideas_count: 0, market_analyses_count: 0 })

  useEffect(() => {
    const fetchUserData = async () => {
      const supabase = getSupabaseClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profile) {
        setProfilePhoto(profile.avatar_url)
        // You might want to have a plan field in profiles table
        // For now defaulting to Gratuit if not present
        // setCurrentPlan(profile.plan || "Gratuit")
      }

      // Fetch usage
      const { count: ideasCount } = await supabase
        .from('ideas')
        .select('*', { count: 'exact', head: true })
      
      const { count: marketsCount } = await supabase
        .from('market_analyses')
        .select('*', { count: 'exact', head: true })

      setUsage({
        ideas_count: ideasCount || 0,
        market_analyses_count: marketsCount || 0
      })
    }

    fetchUserData()
  }, [])

  const updatePlan = (plan: PlanType) => {
    setCurrentPlan(plan)
    // Here you would normally update the database
  }

  const updateProfilePhoto = (photo: string | null) => {
    setProfilePhoto(photo)
  }

  return (
    <UserContext.Provider value={{ 
      currentPlan, 
      setCurrentPlan: updatePlan,
      profilePhoto,
      setProfilePhoto: updateProfilePhoto,
      usage
    }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
