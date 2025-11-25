"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { Send, Loader2, CheckCircle, AlertCircle, MessageCircle } from "lucide-react"
import { validateForm, formatPhoneNumber, applyPhoneMask } from "../utils/validation"
import { generateWhatsAppLink } from "../utils/whatsapp"

interface FormData {
  name: string
  email: string
  whatsapp: string
  projectType: string
  budget: string
  deadline: string
  description: string
}

interface QuoteFormProps {
  formData: FormData
  setFormData: (data: FormData) => void
}

export default function QuoteForm({ formData, setFormData }: QuoteFormProps) {
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [honeypot, setHoneypot] = useState("")

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    if (name === "whatsapp") {
      const masked = applyPhoneMask(value)
      setFormData({ ...formData, [name]: masked })
    } else {
      setFormData({ ...formData, [name]: value })
    }

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (honeypot) {
      console.log("Honeypot detectado - spam")
      return
    }

    const validation = validateForm(formData, consent)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setStatus("sending")
    setErrors({})

    try {
      const success = await sendToFormspree()

      if (success) {
        setStatus("success")
        resetForm()
      } else {
        throw new Error("Falha no envio")
      }
    } catch (error) {
      console.error("Erro no envio:", error)
      setStatus("error")
    }
  }

  const sendToFormspree = async (): Promise<boolean> => {
    const formDataToSend = new FormData()
    
    // Mapeia os campos do formulário para o FormData
    formDataToSend.append("name", formData.name)
    formDataToSend.append("email", formData.email)
    formDataToSend.append("whatsapp", formatPhoneNumber(formData.whatsapp))
    formDataToSend.append("projectType", formData.projectType)
    formDataToSend.append("budget", formData.budget)
    formDataToSend.append("deadline", formData.deadline)
    formDataToSend.append("description", formData.description)
    formDataToSend.append("_subject", `Nova Solicitação de Orçamento - ${formData.projectType}`)
    formDataToSend.append("_replyto", formData.email)

    try {
      const response = await fetch("https://formspree.io/f/myzabnpk", {
        method: "POST",
        body: formDataToSend,
        headers: {
          "Accept": "application/json"
        }
      })

      return response.ok
    } catch (error) {
      console.error("Erro ao enviar para Formspree:", error)
      return false
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      whatsapp: "",
      projectType: "",
      budget: "",
      deadline: "",
      description: "",
    })
    setConsent(false)
    setTimeout(() => setStatus("idle"), 5000)
  }

  const isFormValid = () => {
    const validation = validateForm(formData, consent)
    return validation.isValid && status !== "sending"
  }

  return (
    <section id="orcamento" className="py-20 px-6 bg-slate-50">
      <div className="max-w-[700px] mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 text-center mb-4">Solicite um Orçamento</h2>
        <p className="text-slate-600 text-center mb-10">
          Preencha o formulário e receba uma proposta personalizada em até 1 dia útil
        </p>

        {status === "success" && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-green-900">Solicitação enviada com sucesso!</p>
              <p className="text-sm text-green-700">Responderemos em até 1 dia útil.</p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-900">Erro ao enviar formulário</p>
              <p className="text-sm text-red-700">
                Tente novamente ou entre em contato por{" "}
                <a
                  href={generateWhatsAppLink(formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <div className="space-y-5">
            <div style={{ position: "absolute", left: "-5000px" }} aria-hidden="true">
              <input
                type="text"
                name="honeypot"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-900 mb-1.5">
                Nome completo *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                  errors.name ? "border-red-300 bg-red-50" : "border-slate-300"
                }`}
                placeholder="Seu nome completo"
              />
              {errors.name && (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-900 mb-1.5">
                E-mail *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                  errors.email ? "border-red-300 bg-red-50" : "border-slate-300"
                }`}
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-900 mb-1.5">
                WhatsApp *
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                  errors.whatsapp ? "border-red-300 bg-red-50" : "border-slate-300"
                }`}
                placeholder="+55 (11) 99999-9999"
              />
              {errors.whatsapp && (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.whatsapp}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="projectType" className="block text-sm font-medium text-slate-900 mb-1.5">
                Tipo de projeto *
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                  errors.projectType ? "border-red-300 bg-red-50" : "border-slate-300"
                }`}
              >
                <option value="">Selecione uma opção</option>
                <option value="Website">Website</option>
                <option value="App Mobile">App Mobile</option>
                <option value="API/Backend">API/Backend</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Integração">Integração</option>
                <option value="Outro">Outro</option>
              </select>
              {errors.projectType && (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.projectType}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-slate-900 mb-1.5">
                  Orçamento estimado *
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                    errors.budget ? "border-red-300 bg-red-50" : "border-slate-300"
                  }`}
                >
                  <option value="">Selecione</option>
                  <option value="R$ 2-5k">R$ 2–5k</option>
                  <option value="R$ 5-15k">R$ 5–15k</option>
                  <option value="R$ 15-40k">R$ 15–40k</option>
                  <option value="R$ 40k+">R$ 40k+</option>
                </select>
                {errors.budget && (
                  <p className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.budget}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="deadline" className="block text-sm font-medium text-slate-900 mb-1.5">
                  Prazo desejado *
                </label>
                <select
                  id="deadline"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                    errors.deadline ? "border-red-300 bg-red-50" : "border-slate-300"
                  }`}
                >
                  <option value="">Selecione</option>
                  <option value="Urgente">Urgente</option>
                  <option value="1-2 meses">1–2 meses</option>
                  <option value="3-6 meses">3–6 meses</option>
                  <option value="Flexível">Flexível</option>
                </select>
                {errors.deadline && (
                  <p className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.deadline}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-900 mb-1.5">
                Descrição do projeto *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none ${
                  errors.description ? "border-red-300 bg-red-50" : "border-slate-300"
                }`}
                placeholder="Descreva seu projeto, funcionalidades desejadas, público-alvo..."
              />
              {errors.description && (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700 leading-relaxed">
                  Concordo com o tratamento dos meus dados para contato comercial. *
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="pt-4 space-y-3">
              <button
                type="submit"
                disabled={!isFormValid()}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-6 py-4 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Solicitação
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.open(generateWhatsAppLink(formData), "_blank")}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg font-semibold transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}