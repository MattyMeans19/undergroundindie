'use client'
import NavPanel from "@/components/NavPanel"
import { accountInfo, projects } from "@/lib/test-data/dummy-data"
import Image from "next/image"
import { useState } from "react"
import type { FormEvent } from "react"

type Project = (typeof projects)[number]
type ProjectDraft = Omit<Project, "id" | "ownerId">

const emptyProjectDraft: ProjectDraft = {
    title: "",
    image: "",
    member_role: [{user: accountInfo.userId, role: ""}],
    status: "",
    description: "",
}

export default function MyProjects(){
    const [projectList, setProjectList] = useState<Project[]>(projects.filter((project) => project.member_role.some((member) => member.user === accountInfo.userId)))
    const [isAddProjectOpen, setIsAddProjectOpen] = useState(false)
    const [editingProject, setEditingProject] = useState<Project | null>(null)
    const [projectDraft, setProjectDraft] = useState<ProjectDraft>(emptyProjectDraft)
    const [formError, setFormError] = useState("")

    function openAddProject() {
        setProjectDraft(emptyProjectDraft)
        setFormError("")
        setIsAddProjectOpen(true)
    }

    function closeAddProject() {
        setIsAddProjectOpen(false)
        setProjectDraft(emptyProjectDraft)
        setFormError("")
    }

    function updateProjectDraft(field: keyof ProjectDraft, value: string | Array<{ user: string, role: string }>) {
        setProjectDraft((currentDraft) => ({ ...currentDraft, [field]: value }))
        setFormError("")
    }

    function addProject(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const newProject = {
            id: crypto.randomUUID(),
            ownerId: accountInfo.userId,
            title: projectDraft.title.trim(),
            image: projectDraft.image.trim(),
            member_role: [{ user: accountInfo.userId, role: projectDraft.member_role[0]?.role || '' }],
            status: projectDraft.status.trim(),
            description: projectDraft.description.trim(),
        }

        if ([newProject.title, newProject.member_role, newProject.status, newProject.description].some((value) => !value)) {
            setFormError("Please complete every field before saving.")
            return
        }

        setProjectList((currentProjects) => [...currentProjects, newProject])
        closeAddProject()
    }

    return(
        <div className="contentPage">
            <div className="h-fit md:h-full p-5 col-span-1">
                <NavPanel /> 
            </div>
            <div className="w-full h-full p-5 md:p-10 col-span-3 overflow-y-scroll inner-scrollbar">
                <div className="mb-5 flex justify-end">
                    <button
                        type="button"
                        onClick={openAddProject}
                        className="rounded-md bg-app-accent px-4 py-2 font-semibold text-app-bg transition-colors hover:bg-app-accent-hover focus:outline-none focus:ring-2 focus:ring-app-accent focus:ring-offset-2 focus:ring-offset-app-bg"
                    >
                        Add Project
                    </button>
                </div>
                <div className="grid grid-cols-1 content-start gap-5 md:grid-cols-2 md:gap-6">
                {projectList.map((project) => (
                    <article key={project.id} className="flex h-full flex-col gap-5 rounded-xl border-2 border-app-border bg-app-primary/30 p-5 md:p-6">
                        <h2 className="flex min-h-14 items-center justify-center text-center text-2xl font-bold text-app-accent underline">
                            {project.title}
                        </h2>
                        {project.image ? (
                            <Image
                                src={project.image}
                                alt={project.title}
                                width={400}
                                height={400}
                                className="mx-auto w-full max-w-sm rounded-lg object-cover"
                            />
                        ) : (
                            <div className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-lg border border-dashed border-app-border bg-app-bg/60 p-4 text-center text-app-secondary">
                                Image upload coming soon
                            </div>
                        )}
                        <div className="mt-auto space-y-4 border-t border-app-border pt-4">
                            <div className="grid grid-cols-2 gap-4">
                                <p className="text-app-secondary">
                                    <span className="block text-sm font-bold uppercase tracking-wide text-app-accent">Role</span>
                                    <span className="text-lg">{project.member_role[0]?.role || 'Not specified'}</span>
                                </p>
                                <p className="text-app-secondary">
                                    <span className="block text-sm font-bold uppercase tracking-wide text-app-accent">Status</span>
                                    <span className="text-lg">{project.status}</span>
                                </p>
                            </div>
                            <p className="text-app-secondary leading-relaxed">
                                <span className="font-bold text-app-accent">Description: </span>
                                {project.description}
                            </p>
                        </div>
                        {project.ownerId === accountInfo.userId && (
                            <div className="mt-4 flex justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingProject(project)}
                                    className="rounded-md border border-app-border px-4 py-2 font-semibold text-app-secondary transition-colors hover:bg-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent"
                                >
                                    Edit Project
                                </button>
                                <button
                                    type="button"
                                    className="rounded-md bg-app-danger px-4 py-2 text-app-accent hover:bg-red-500/80 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                >
                                    Delete Project
                                </button>
                            </div>
                        )}
                    </article>
                ))}
                </div>
            </div>

            {isAddProjectOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="add-project-title"
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border-2 border-app-border bg-app-card p-5 shadow-xl shadow-black/50 md:p-8"
                    >
                        <h2 id="add-project-title" className="mb-6 text-2xl font-bold text-app-accent">
                            Add Project
                        </h2>
                        <form onSubmit={addProject} className="flex flex-col gap-4">
                            <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                Project title
                                <input
                                    autoFocus
                                    required
                                    value={projectDraft.title}
                                    onChange={(event) => updateProjectDraft("title", event.target.value)}
                                    className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary focus:outline-none focus:ring-2 focus:ring-app-accent"
                                />
                            </label>
                            <div className="flex flex-col gap-2 text-sm font-semibold text-app-accent">
                                <span>Project image</span>
                                <button
                                    type="button"
                                    aria-describedby="image-upload-help"
                                    className="w-fit rounded-md border border-app-border px-4 py-2 text-app-secondary transition-colors hover:bg-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent"
                                >
                                    Choose Image
                                </button>
                                <p id="image-upload-help" className="font-normal text-app-secondary/70">
                                    Image selection will be available once storage is connected.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                    Role
                                    <input
                                        required
                                        value={projectDraft.member_role[0]?.role || ''}
                                        onChange={(event) => updateProjectDraft("member_role", [{ user: accountInfo.userId, role: event.target.value }])}
                                        className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    />
                                </label>
                                <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                    Status
                                    <input
                                        required
                                        value={projectDraft.status}
                                        onChange={(event) => updateProjectDraft("status", event.target.value)}
                                        className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    />
                                </label>
                            </div>
                            <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                Description
                                <textarea
                                    required
                                    rows={4}
                                    value={projectDraft.description}
                                    onChange={(event) => updateProjectDraft("description", event.target.value)}
                                    className="resize-y rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary focus:outline-none focus:ring-2 focus:ring-app-accent"
                                />
                            </label>
                            {formError && <p role="alert" className="text-sm text-red-400">{formError}</p>}
                            <div className="mt-2 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={closeAddProject}
                                    className="rounded-md border border-app-border px-4 py-2 font-semibold text-app-secondary transition-colors hover:bg-app-bg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-md bg-app-accent px-4 py-2 font-semibold text-app-bg transition-colors hover:bg-app-accent-hover"
                                >
                                    Save Project
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
            {editingProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="edit-project-title"
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border-2 border-app-border bg-app-card p-5 shadow-xl shadow-black/50 md:p-8"
                    >
                        <h2 id="edit-project-title" className="mb-6 text-2xl font-bold text-app-accent">
                            Edit Project
                        </h2>
                        <div className="flex flex-col gap-4">
                            <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                Project title
                                <input
                                    autoFocus
                                    placeholder={editingProject.title}
                                    className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary placeholder:text-app-secondary/70 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                />
                            </label>
                            <div className="flex flex-col gap-2 text-sm font-semibold text-app-accent">
                                <span>Project image</span>
                                <button
                                    type="button"
                                    aria-describedby="edit-image-upload-help"
                                    className="w-fit rounded-md border border-app-border px-4 py-2 text-app-secondary transition-colors hover:bg-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent"
                                >
                                    Choose Image
                                </button>
                                <p id="edit-image-upload-help" className="font-normal text-app-secondary/70">
                                    Current image: {editingProject.image || "No image selected"}. Image selection will be available once storage is connected.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                    Role
                                    <input
                                        placeholder={editingProject.member_role[0]?.role || 'Enter role'}
                                        className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary placeholder:text-app-secondary/70 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    />
                                </label>
                                <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                    Status
                                    <input
                                        placeholder={editingProject.status}
                                        className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary placeholder:text-app-secondary/70 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    />
                                </label>
                            </div>
                            <label className="flex flex-col gap-1 text-sm font-semibold text-app-accent">
                                Description
                                <textarea
                                    rows={4}
                                    placeholder={editingProject.description}
                                    className="resize-y rounded-md border border-app-border bg-app-bg px-3 py-2 text-base text-app-secondary placeholder:text-app-secondary/70 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                />
                            </label>
                            <div className="mt-2 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingProject(null)}
                                    className="rounded-md border border-app-border px-4 py-2 font-semibold text-app-secondary transition-colors hover:bg-app-bg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="rounded-md bg-app-accent px-4 py-2 font-semibold text-app-bg transition-colors hover:bg-app-accent-hover"
                                >
                                    Save Project
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </div>
    )
}