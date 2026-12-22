'use client'

import {feedPosts} from "@/lib/test-data/dummy-data"
import Image from "next/image"
import { getFormattedRelativeTime } from "./HelpFunctions"
import {useState} from "react"
import Post from "./Post"
import { FeedPost } from "@/lib/definitions"

export default function Feed(){
    const [showPost, setShowPost] = useState<boolean>(false);
    const [showCreatePost, setShowCreatePost] = useState<boolean>(false);
    const [currentPost, setCurrentPost] = useState<FeedPost>(feedPosts[0] as FeedPost); // Initialize with the first post

    return(
        <div className="w-full flex flex-col gap-3 pb-10 relative">
            <button
                type="button"
                onClick={() => setShowCreatePost(true)}
                aria-haspopup="dialog"
                className="w-fit self-center z-20 rounded-md bg-app-accent px-4 py-2 font-semibold text-app-bg text-2xl shadow-lg shadow-black/40 transition-colors hover:bg-app-accent-hover focus:outline-none focus:ring-2 focus:ring-app-accent"
            >
                Create Post
            </button>
            {feedPosts.map((post) => (
                <article key={post.postId} className="md:mt-15 bg-app-card text-app-secondary p-3 md:p-4 rounded-lg border-5 border-app-border relative flex flex-col gap-3 md:gap-4 shadow-md shadow-app-accent">
                    
                    <div className="flex flex-wrap items-center gap-2 bg-app-primary/30 border-2 border-app-border p-2 rounded-md w-fit">
                        <Image src={post.authorPic} width={500} height={500} alt="Author profile picture" className="rounded-full size-14 md:size-16" />
                        <strong className="text-app-accent text-lg md:text-xl">{post.authorId}</strong>
                        <span className="w-full text-xs text-end">posted {getFormattedRelativeTime(post.timestamp)}</span>
                    </div> 
                    <p className="md:ml-10 bg-app-secondary/30 p-3 text-base md:text-lg rounded-md border-5 border-app-border">
                        {post.content}
                        {post.tags.length > 0 && (
                            <span className="text-app-accent text-lg flex flex-wrap gap-2 mt-2">
                                {" "}
                                {post.tags.map((tag) => (
                                    <p key={tag} className="bg-app-accent text-app-bg px-2 py-1 rounded-md">
                                        {tag}
                                    </p>
                                ))}
                            </span>
                        )}
                    </p>
                    {post.media.map((mediaItem) => (
                        <div key={mediaItem.mediaId}>
                            {mediaItem.type === "video" && (
                                <video controls width="1920" height="1080" preload="none" className="w-full max-w-3xl max-h-[35vh] place-self-center object-cover rounded-lg">
                                    <source src={mediaItem.url} type="video/mp4" />
                                </video>
                            )} 
                            {mediaItem.type === "image" && (
                                <Image src={mediaItem.url} width={1920} height={1080} alt="Post media" className="w-full max-w-xl max-h-[24vh] place-self-center object-contain rounded-lg" />
                            )}
                            {mediaItem.type === "audio" && (
                                <audio controls className="w-full max-w-xl place-self-center rounded-lg">
                                    <source src={mediaItem.url} type="audio/mpeg" />
                                </audio>
                            )}
                            <div className="w-full h-full flex flex-row flex-nowrap justify-between p-2">
                                <button className="text-xl py-2 px-5 rounded-3xl hover:bg-app-secondary/25 active:bg-app-secondary transition-colors duration-200"
                                onClick={() => {
                                    setShowPost(true);
                                    setCurrentPost(post as FeedPost);
                                }}>
                                    💬
                                    <p className="text-xs">{post.comments.length} comments</p>
                                </button>
                                <button className="text-xl p-2 rounded-3xl hover:bg-app-secondary/25 active:bg-app-secondary transition-colors duration-200">
                                    👍
                                    <p className="text-xs">{post.likes} likes</p>
                                </button> 
                            </div>
                        </div>
                    ))}
                </article>
            ))}
            {showCreatePost && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-app-bg/90 p-4">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="create-post-title"
                        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border-5 border-app-border bg-app-card p-5 text-app-secondary shadow-md shadow-app-accent md:p-8"
                    >
                        <h2 id="create-post-title" className="mb-6 text-2xl font-bold text-app-accent">
                            Create a Post
                        </h2>
                        <div className="flex flex-col gap-5">
                            <label className="flex flex-col gap-2 font-semibold text-app-accent">
                                Post content
                                <textarea
                                    required
                                    rows={5}
                                    placeholder="What would you like to share?"
                                    className="resize-y rounded-md border-2 border-app-border bg-app-bg p-3 font-normal text-app-secondary placeholder:text-app-secondary/50 focus:outline-none focus:ring-2 focus:ring-app-accent"
                                />
                            </label>
                            <fieldset className="flex flex-col gap-3 rounded-md border border-app-border p-4">
                                <legend className="px-2 font-semibold text-app-accent">Media (optional)</legend>
                                <div className="flex flex-col items-start gap-2">
                                    <button
                                        type="button"
                                        className="rounded-md border border-app-border px-4 py-2 text-sm font-semibold text-app-secondary transition-colors hover:bg-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent"
                                    >
                                        Upload Media
                                    </button>
                                    <p className="text-sm text-app-secondary/70">
                                        Media uploads will be available later.
                                    </p>
                                </div>
                            </fieldset>
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCreatePost(false)}
                                    className="rounded-md border border-app-border px-4 py-2 font-semibold text-app-secondary transition-colors hover:bg-app-bg focus:outline-none focus:ring-2 focus:ring-app-accent"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="rounded-md bg-app-accent px-4 py-2 font-semibold text-app-bg transition-colors hover:bg-app-accent-hover focus:outline-none focus:ring-2 focus:ring-app-accent"
                                >
                                    Post
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            )}
            {showPost && (
                <div className="fixed top-0 left-0 w-full h-full bg-app-bg/90 z-30 flex items-center justify-center">
                    <button className="absolute top-4 right-4 text-app-accent text-2xl hover:bg-app-secondary/25 active:bg-app-secondary transition-colors duration-200" onClick={() => setShowPost(false)}>
                       Close ✕
                    </button>
                    <div className="bg-app-card text-app-secondary p-4 rounded-lg border-5 border-app-border relative flex flex-col gap-6 shadow-md shadow-app-accent max-w-[90%] max-h-[90%] overflow-y-auto inner-scrollbar">
                        <Post post={currentPost} />
                    </div>
                </div>
            )}
        </div>
    )
}