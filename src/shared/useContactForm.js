import { useState, useCallback } from 'react'
import emailjs from '@emailjs/browser'

// Replace these with your EmailJS credentials from https://dashboard.emailjs.com/admin
const EMAILJS_SERVICE_ID = 'service_lhym6fe'
const EMAILJS_TEMPLATE_ID = 'template_25931zp'
const EMAILJS_PUBLIC_KEY = 'DSvQHecMlSe_MWIRc'

export function useContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleChange = useCallback((e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }, [])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    setSending(true)
    setError(null)

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setSubmitted(true)
    } catch (err) {
      setError(err?.text || err?.message || 'Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }, [formData])

  return { formData, handleChange, handleSubmit, submitted, sending, error }
}
