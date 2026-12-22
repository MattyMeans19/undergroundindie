'use client'

import NavBar from "@/components/NavBar"
import NavPanel from "@/components/NavPanel"
import { messages } from "@/lib/test-data/dummy-data"
import { useState } from "react"

type Message = (typeof messages)[number]
type Folder = "inbox" | "archived" | "trash"

const folders: { id: Folder; label: string }[] = [
    { id: "inbox", label: "Inbox" },
    { id: "archived", label: "Archived" },
    { id: "trash", label: "Trash" },
]

function formatMessageDate(timestamp: string) {
    return new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "UTC",
    }).format(new Date(timestamp))
}

function isInFolder(message: Message, folder: Folder) {
    if (folder === "inbox") {
        return message.status === "read" || message.status === "unread"
    }

    return message.status === folder
}

export default function Messages(){
    const [messageList, setMessageList] = useState<Message[]>(messages)
    const [activeFolder, setActiveFolder] = useState<Folder>("inbox")
    const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null)

    const visibleMessages = messageList.filter((message) => isInFolder(message, activeFolder))
    const selectedMessage = visibleMessages.find((message) => message.id === selectedMessageId)

    function openMessage(message: Message) {
        setSelectedMessageId(message.id)

        if (message.status === "unread") {
            setMessageList((currentMessages) =>
                currentMessages.map((currentMessage) =>
                    currentMessage.id === message.id
                        ? { ...currentMessage, status: "read" }
                        : currentMessage
                )
            )
        }
    }

    function changeFolder(folder: Folder) {
        setActiveFolder(folder)

        if (window.innerWidth < 768) {
            setSelectedMessageId(null)
            return
        }

        const firstMessage = messageList.find((message) => isInFolder(message, folder))

        if (firstMessage) {
            openMessage(firstMessage)
        } else {
            setSelectedMessageId(null)
        }
    }

    function archiveMessage(messageId: string) {
        setMessageList((currentMessages) =>
            currentMessages.map((message) =>
                message.id === messageId ? { ...message, status: "archived" } : message
            )
        )

        if (selectedMessageId === messageId) {
            const nextMessage = visibleMessages.find((message) => message.id !== messageId)
            if (nextMessage) {
                openMessage(nextMessage)
            } else {
                setSelectedMessageId(null)
            }
        }
    }

    function deleteMessage(messageId: string) {
        if (activeFolder === "trash") {
            setMessageList((currentMessages) =>
                currentMessages.filter((message) => message.id !== messageId)
            )
        } else {
            setMessageList((currentMessages) =>
                currentMessages.map((message) =>
                    message.id === messageId ? { ...message, status: "trash" } : message
                )
            )
        }

        if (selectedMessageId === messageId) {
            const nextMessage = visibleMessages.find((message) => message.id !== messageId)
            if (nextMessage) {
                openMessage(nextMessage)
            } else {
                setSelectedMessageId(null)
            }
        }
    }

    return(
        <div className="contentPage">
            <div className="h-fit md:h-full p-5 col-span-1">
                <NavPanel /> 
            </div>
            <main className="flex h-full w-full grow flex-col gap-5 p-5 md:p-10 col-span-3 overflow-y-scroll inner-scrollbar">
                <h1 className="text-center text-3xl font-bold text-app-accent underline">Messages</h1>
                <nav aria-label="Message folders" className={`${selectedMessage ? "hidden md:flex" : "flex"} flex-wrap justify-center gap-3 rounded-lg border-2 border-app-border bg-app-card/95 p-4 shadow-md shadow-app-accent/30 md:gap-6`}>
                    {folders.map((folder) => (
                        <button
                            key={folder.id}
                            type="button"
                            aria-pressed={activeFolder === folder.id}
                            onClick={() => changeFolder(folder.id)}
                            className={`rounded-full border-2 px-6 py-2 text-lg font-semibold capitalize transition-colors focus:outline-none focus:ring-2 focus:ring-app-accent ${
                                activeFolder === folder.id
                                    ? "border-app-accent bg-app-accent text-app-bg"
                                    : "border-app-border bg-app-bg text-app-secondary hover:border-app-accent hover:text-app-accent"
                            }`}
                        >
                            {folder.label}
                            <span className="ml-2 text-">
                                ({messageList.filter((message) => isInFolder(message, folder.id)).length})
                            </span>
                        </button>
                    ))}
                </nav>
                <div className="grid h-full grow grid-cols-1 gap-4 lg:grid-cols-[minmax(16rem,0.38fr)_minmax(0,1fr)]">
                    <section
                        aria-label={`${activeFolder} messages`}
                        className={`${selectedMessage ? "hidden md:block" : "block"}  h-full overflow-y-auto rounded-lg border-2 border-app-border bg-app-card/95 p-3 shadow-md shadow-app-accent/30 inner-scrollbar lg:max-h-none`}
                    >
                        {visibleMessages.length > 0 ? (
                            <ul className="flex flex-col gap-2">
                                {visibleMessages.map((message) => {
                                    const isUnread = message.status === "unread"
                                    const isSelected = selectedMessageId === message.id

                                    return (
                                        <li key={message.id} className={`rounded-lg border p-2 transition-colors ${
                                            isSelected
                                                ? "border-app-accent bg-app-primary/40"
                                                : isUnread
                                                    ? "border-app-accent/70 bg-app-primary/25"
                                                    : "border-app-border bg-app-bg/40"
                                        }`}>
                                            <button
                                                type="button"
                                                onClick={() => openMessage(message)}
                                                aria-current={isSelected ? "true" : undefined}
                                                aria-label={`${isUnread ? "Unread message" : "Message"} from ${message.sender}`}
                                                className="w-full rounded-md p-2 text-left focus:outline-none focus:ring-2 focus:ring-app-accent"
                                            >
                                                <span className="flex items-start justify-between gap-2">
                                                    <span className={`break-all text-sm text-app-secondary ${isUnread ? "font-bold" : "font-medium"}`}>
                                                        {message.sender}
                                                    </span>
                                                    <time className="shrink-0 text-xs text-app-secondary/70" dateTime={message.timestamp}>
                                                        {formatMessageDate(message.timestamp)}
                                                    </time>
                                                </span>
                                                <span className={`mt-1 block truncate text-sm text-app-secondary/80 ${isUnread ? "font-semibold" : ""}`}>
                                                    {message.content}
                                                </span>
                                                {isUnread && (
                                                    <span className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-app-accent">
                                                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-app-accent" />
                                                        Unread
                                                    </span>
                                                )}
                                            </button>
                                            <div className="flex flex-wrap gap-1">
                                                {activeFolder === "inbox" && (
                                                    <button
                                                        type="button"
                                                        onClick={() => archiveMessage(message.id)}
                                                        aria-label={`Archive message from ${message.sender}`}
                                                        className="rounded px-2 py-1 text-xs font-semibold text-app-secondary/80 transition-colors hover:text-app-accent focus:outline-none focus:ring-2 focus:ring-app-accent"
                                                    >
                                                        Archive
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => deleteMessage(message.id)}
                                                    aria-label={`${activeFolder === "trash" ? "Permanently delete" : "Move to trash"} message from ${message.sender}`}
                                                    className="rounded px-2 py-1 text-xs font-semibold text-app-secondary/80 transition-colors hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                                >
                                                    {activeFolder === "trash" ? "Delete permanently" : "Delete"}
                                                </button>
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>
                        ) : (
                            <p className="py-12 text-center text-app-secondary/70">
                                No messages in {activeFolder}.
                            </p>
                        )}
                    </section>
                    <section
                        aria-label="Selected message"
                        className={`${selectedMessage ? "flex" : "hidden md:flex"} min-h-80 min-w-0 flex-col overflow-y-auto rounded-lg border-2 border-app-border bg-app-card/95 p-4 shadow-md shadow-app-accent/30 inner-scrollbar md:p-6`}
                    >
                        {selectedMessage ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setSelectedMessageId(null)}
                                    className="mb-4 w-fit rounded-md border border-app-border px-3 py-1.5 text-sm font-semibold text-app-secondary hover:bg-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent md:hidden"
                                >
                                    Back to {activeFolder}
                                </button>
                                <header className="space-y-2 border-b border-app-border pb-5 text-app-secondary">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h2 className="text-xl font-bold text-app-accent">Message</h2>
                                        <time className="text-sm text-app-secondary/70" dateTime={selectedMessage.timestamp}>
                                            {formatMessageDate(selectedMessage.timestamp)}
                                        </time>
                                    </div>
                                    <p><span className="font-bold text-app-accent">From:</span> {selectedMessage.sender}</p>
                                    <p><span className="font-bold text-app-accent">To:</span> {selectedMessage.recipient}</p>
                                </header>
                                <p className="min-h-32 grow whitespace-pre-wrap py-6 leading-relaxed text-app-secondary">
                                    {selectedMessage.content}
                                </p>
                                <label className="flex flex-col gap-2 text-sm font-semibold text-app-accent">
                                    Your response
                                    <textarea
                                        rows={4}
                                        placeholder="Write a response..."
                                        className="resize-y rounded-md border border-app-border bg-app-bg px-3 py-2 text-base font-normal text-app-secondary placeholder:text-app-secondary/50 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    />
                                </label>
                                <div className="mt-4 flex justify-between border-t border-app-border pt-4">
                                    <div className="flex gap-2">
                                        {activeFolder === "inbox" && (
                                            <button
                                                type="button"
                                                onClick={() => archiveMessage(selectedMessage.id)}
                                                className="rounded-md border border-app-border px-4 py-2 font-semibold text-app-secondary transition-colors hover:border-app-accent hover:text-app-accent focus:outline-none focus:ring-2 focus:ring-app-accent"
                                            >
                                                Archive
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => deleteMessage(selectedMessage.id)}
                                            className="rounded-md border border-app-border px-4 py-2 font-semibold text-app-secondary transition-colors hover:border-red-400 hover:bg-red-500/15 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                        >
                                            {activeFolder === "trash" ? "Delete permanently" : "Delete"}
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        className="rounded-md bg-app-accent px-4 py-2 font-semibold text-app-bg transition-colors hover:bg-app-accent-hover focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    >
                                        Send
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex grow items-center justify-center text-center text-app-secondary/70">
                                {visibleMessages.length > 0
                                    ? "Select a message to read it and reply."
                                    : `No messages in ${activeFolder}.`}
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    )
}
