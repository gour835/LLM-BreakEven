'use client'

import { saveLeads } from '@/app/actions/lead'
import { useEffect, useState } from 'react'
// import { saveLeadAction } from '@/app/actions/lead'

interface LeadModalProps {
    isOpen: boolean
    onClose: () => void
    auditRunId: string
    giveShareURL?: boolean
    shareURL?: string
    onSuccess?: (leadId: string) => void
}

export function LeadModal({
    isOpen,
    onClose,
    auditRunId,
    giveShareURL = false,

}: LeadModalProps) {
    const [email, setEmail] = useState('')
    const [companyName, setCompanyName] = useState('')
    const [role, setRole] = useState('')
    const [monthlyLLMSpend, setMonthlyLLMSpend] = useState('')
    const [companyURL, setCompanyURL] = useState('')

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [submitted, setSubmitted] = useState(false)
    const [copied, setCopied] = useState(false)
    const [shareURL, setShareURL] = useState('');

    useEffect(() => {
        async function set_share_url() {
            setShareURL(window.location.href);
        }
        set_share_url();
    }, []);
    if (!isOpen) return null

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setIsSubmitting(true)

        try {
            const result = await saveLeads({
                auditRunId,
                email: email.trim().toLowerCase(),
                companyName: companyName.trim() || undefined,
                role: role.trim() || undefined,
                monthlyLLMSpend: monthlyLLMSpend ? Number(monthlyLLMSpend) : undefined,
                companyURL: companyURL.trim() || undefined,
            })

            if (!result.success) {
                setError(result.reason ?? 'Something went wrong. Please try again.')
                return
            }
            setSubmitted(true)
        } catch {
            setError('Failed to save details. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    async function handleCopy() {

        try {
            await navigator.clipboard.writeText(shareURL)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            // Fallback for older browsers
            const input = document.createElement('input')
            input.value = shareURL
            document.body.appendChild(input)
            input.select()
            document.execCommand('copy')
            document.body.removeChild(input)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
        >
            <div className="relative w-full max-w-md rounded-2xl bg-black/7 p-6 border-2 border-amber-50 shadow-xl">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-200 hover:bg-gray-100 hover:text-gray-600"
                >
                    ✕
                </button>

                {!submitted ? (
                    <>
                        <h2 id="lead-modal-title" className="text-xl font-semibold text-gray-200">
                            Save your audit report
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Please enter your details to link this report to your email.
                        </p>
                        <small>
                            Just enter your email if you have already entered your details before.
                        </small>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-5 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-200">
                                    Work Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="priya@company.com"
                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-white outline-none focus:border-green-200 focus:ring-1 focus:ring-black"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-200">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        placeholder="Acme AI"
                                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-white outline-none focus:border-green-200 focus:ring-1 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-200">
                                        Role
                                    </label>
                                    <input
                                        type="text"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        placeholder="CTO / Founder"
                                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-white outline-none focus:border-green-200 focus:ring-1 focus:ring-black"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-200">
                                    Monthly LLM Spend (USD)
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    step={1}
                                    value={monthlyLLMSpend}
                                    onChange={(e) => setMonthlyLLMSpend(e.target.value)}
                                    placeholder="e.g. 5000"
                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-white outline-none focus:border-green-200 focus:ring-1 focus:ring-black"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400">
                                    Company URL
                                </label>
                                <input
                                    type="url"
                                    value={companyURL}
                                    onChange={(e) => setCompanyURL(e.target.value)}
                                    placeholder="https://company.com"
                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-white outline-none focus:border-green-200 focus:ring-1 focus:ring-black"
                                />
                            </div>

                            {error && (
                                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? 'Saving...' : 'Submit'}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="py-2">
                        <h2 className="text-xl font-semibold text-white">
                            You&apos;re all set
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Your details have been saved for <span className="font-medium text-gray-300">{email}</span>.
                        </p>

                        {giveShareURL && shareURL && (
                            <div className="mt-5">
                                <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
                                    Share URL
                                </label>
                                <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-1.5">
                                    <input
                                        type="text"
                                        readOnly
                                        value={shareURL}
                                        onFocus={(e) => e.currentTarget.select()}
                                        className="w-full bg-transparent px-2 text-sm text-gray-700 outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="shrink-0 rounded-md bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:bg-gray-800"
                                    >
                                        {copied ? 'Copied!' : 'Copy'}
                                    </button>
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full mt-5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}