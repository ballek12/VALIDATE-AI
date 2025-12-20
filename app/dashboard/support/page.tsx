"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send, User, Bot, Sparkles, HelpCircle, FileText, Zap } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MarkdownRenderer } from "@/components/markdown-renderer"
import { motion, AnimatePresence } from "framer-motion"
import { getSupabaseClient } from "@/lib/supabase/client"

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    content: "Bonjour ! 👋 Je suis le support technique ValidateAI. Quel problème rencontrez-vous ?",
    time: "Maintenant",
  },
]

const quickActions = [
  { icon: HelpCircle, label: "Problème de connexion", message: "J'ai un problème pour me connecter à mon compte" },
  { icon: FileText, label: "PDF ne fonctionne pas", message: "Je n'arrive pas à télécharger mon rapport en PDF" },
  { icon: Zap, label: "Bug d'affichage", message: "J'ai un bug d'affichage sur l'application" },
]

export default function SupportPage() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 100) + 'px'
    }
  }, [input])

  const handleSend = async (messageContent?: string) => {
    const content = messageContent || input
    if (!content.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      role: "user" as const,
      content: content,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    try {
      const supabaseClient = getSupabaseClient()
      const { data: { session } } = await supabaseClient.auth.getSession()

      const { data, error } = await supabaseClient.functions.invoke('support-ai', {
        body: {
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          }))
        },
        headers: session ? {
          Authorization: `Bearer ${session.access_token}`
        } : undefined
      })

      if (error) throw new Error(error.message || 'Failed to fetch response')

      const assistantMessageId = Date.now() + 1
      setMessages(prev => [...prev, {
        id: assistantMessageId,
        role: "assistant" as const,
        content: typeof data === 'string' ? data : (data.content || ""),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }])

    } catch (error) {
      console.error("Erreur support:", error)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: "assistant" as const,
        content: "Désolé, j'ai rencontré une erreur technique. Veuillez réessayer dans quelques instants.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const showQuickActions = messages.length <= 1 && !isLoading

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col bg-zinc-950">
      {/* Header fixe */}
      <div className="shrink-0 px-4 py-3 border-b border-zinc-800/50 bg-zinc-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <div className="relative">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#5100fd] to-[#7e42ff] flex items-center justify-center shadow-lg shadow-[#5100fd]/20">
              <HelpCircle className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-zinc-900 rounded-full" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-white">Support Technique</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-400 text-xs">En ligne</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zone des messages - prend tout l'espace disponible */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-2.5 max-w-[85%] lg:max-w-[70%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <Avatar className={`h-8 w-8 shrink-0 ${msg.role === "user" ? "border-zinc-700" : "border-[#5100fd]/30"} border`}>
                    <AvatarFallback className={msg.role === "user" ? "bg-zinc-800 text-zinc-300" : "bg-gradient-to-br from-[#5100fd] to-[#7e42ff] text-white"}>
                      {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-gradient-to-br from-[#5100fd] to-[#6d28d9] text-white rounded-br-sm"
                          : "bg-zinc-900 text-zinc-200 rounded-bl-sm border border-zinc-800/60"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <MarkdownRenderer content={msg.content} className="text-zinc-200 prose-invert" />
                      ) : (
                        msg.content
                      )}
                    </div>
                    <span className={`text-[10px] text-zinc-600 px-1 ${msg.role === "user" ? "text-right" : "text-left"}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {/* Loading indicator */}
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex gap-2.5">
                <Avatar className="h-8 w-8 border border-[#5100fd]/30">
                  <AvatarFallback className="bg-gradient-to-br from-[#5100fd] to-[#7e42ff] text-white">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-zinc-900 px-4 py-3 rounded-2xl rounded-bl-sm border border-zinc-800/60 flex items-center gap-1.5">
                  {[0, 0.15, 0.3].map((delay, i) => (
                    <motion.span 
                      key={i}
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay }}
                      className="w-2 h-2 bg-[#5100fd] rounded-full"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          {showQuickActions && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="pt-2"
            >
              <p className="text-zinc-500 text-xs mb-2">Suggestions</p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                    onClick={() => handleSend(action.message)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800/60 text-zinc-300 text-xs hover:bg-zinc-800 hover:border-zinc-700 hover:text-white transition-all"
                  >
                    <action.icon className="w-3.5 h-3.5 text-[#5100fd]" />
                    {action.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input fixe en bas */}
      <div className="shrink-0 border-t border-zinc-800/50 bg-zinc-900/80 backdrop-blur-sm p-4">
        <div className="flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Écrivez votre message..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#5100fd]/50 focus:ring-1 focus:ring-[#5100fd]/20 resize-none min-h-[48px] max-h-[100px] transition-all"
              rows={1}
            />
          </div>
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="bg-gradient-to-r from-[#5100fd] to-[#7e42ff] hover:opacity-90 text-white h-12 w-12 rounded-xl p-0 flex items-center justify-center shadow-lg shadow-[#5100fd]/25 transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:scale-100 shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-[10px] text-zinc-600 text-center mt-2 max-w-4xl mx-auto">
          Support technique ValidateAI • Aide sur l'utilisation de l'app uniquement
        </p>
      </div>
    </div>
  )
}
