'use client'
import { AccountInfo } from "@/lib/definitions"
import { useState } from "react"
import { accountInfo as initialAccountInfo } from "@/lib/test-data/dummy-data"


type EditableField = "userName" | "email" | "fName" | "lName" | "country" | "state"

const editableFields: { key: EditableField; label: string }[] = [
    { key: "userName", label: "Username" },
    { key: "email", label: "Email" },
    { key: "fName", label: "First Name" },
    { key: "lName", label: "Last Name" },
    { key: "country", label: "Country" },
    { key: "state", label: "State" },
]
export default function AccountSettings(){
    const [accountInfo, setAccountInfo] = useState<AccountInfo>(initialAccountInfo)
    const [editingField, setEditingField] = useState<EditableField | null>(null)
    const [draft, setDraft] = useState("")

    function startEditing(field: EditableField) {
        setEditingField(field)
        setDraft("")
    }

    function cancelEditing() {
        setEditingField(null)
        setDraft("")
    }

    function saveEdit(field: EditableField) {
        setAccountInfo((current) => ({ ...current, [field]: draft }))
        cancelEditing()
    }
    return(
        <div className="h-full w-full flex-1 bg-app-bg flex flex-col">
                <h1 className="text-3xl font-bold text-app-accent underline text-end  md:text-center">Account Information</h1>
                <div className="w-full h-full content-center p-5">
                    <div className="border-2 border-app-border rounded-xl bg-app-primary/30 min-h-full p-5 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 content-start">
                        {editableFields.map(({ key, label }) => {
                            const value = accountInfo[key]
                            const isEditing = editingField === key
                            const hasChanged = draft.length > 0 && draft !== value

                            return (
                                <div key={key} className="min-w-0 rounded-lg border border-app-border bg-app-card/70 p-4 shadow-sm shadow-black/20">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0 flex-1">
                                            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-app-accent">{label}</p>
                                            {isEditing ? (
                                                <input
                                                    aria-label={`Edit ${label}`}
                                                    autoFocus
                                                    value={draft}
                                                    placeholder={value}
                                                    onChange={(event) => setDraft(event.target.value)}
                                                    onKeyDown={(event) => {
                                                        if (event.key === "Escape") cancelEditing()
                                                        if (event.key === "Enter" && hasChanged) saveEdit(key)
                                                    }}
                                                    className="w-full rounded-md border border-app-border bg-app-bg px-3 py-2 text-app-secondary placeholder:text-app-secondary/60 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                                />
                                            ) : (
                                                <p className="wrap-break-words text-lg text-app-secondary md:text-xl">{value}</p>
                                            )}
                                        </div>
                                        {!isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => startEditing(key)}
                                                className="shrink-0 rounded-md border border-app-border px-3 py-1 text-sm font-semibold text-app-accent transition-colors hover:bg-app-accent hover:text-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent"
                                            >
                                                Edit
                                            </button>
                                        )}
                                    </div>
                                    {isEditing && hasChanged && (
                                        <div className="mt-3 flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={cancelEditing}
                                                className="rounded-md border border-app-border px-3 py-1.5 text-sm text-app-secondary transition-colors hover:bg-app-bg"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => saveEdit(key)}
                                                className="rounded-md bg-app-accent px-3 py-1.5 text-sm font-semibold text-app-bg transition-colors hover:bg-app-accent-hover"
                                            >
                                                Save
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                        <div className="min-w-0 rounded-lg border border-app-border bg-app-card/70 p-4 shadow-sm shadow-black/20">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-app-accent">UserID</p>
                            <p className="wrap-break-words text-lg text-app-secondary md:text-xl">{accountInfo.userId}</p>
                        </div>
                        <div className="min-w-0 rounded-lg border border-app-border bg-app-card/70 p-4 shadow-sm shadow-black/20">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-app-accent">Age</p>
                            <p className="wrap-break-words text-lg text-app-secondary md:text-xl">{accountInfo.age}</p>
                        </div>
                        <div className="min-w-0 rounded-lg border border-app-border bg-app-card/70 p-4 shadow-sm shadow-black/20">
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-app-accent">Tier</p>
                            <p className="wrap-break-words text-lg text-app-secondary md:text-xl">{accountInfo.tier}</p>
                        </div>
                    </div>
                </div> 
        </div>
    )
}