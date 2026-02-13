"use client"

import { useEffect, useState } from "react"
import { supabase } from "./lib/supabase"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [bookmarks, setBookmarks] = useState<any[]>([])

  useEffect(() => {
    getUser()
  }, [])

  async function getUser() {
    const { data } = await supabase.auth.getUser()
    setUser(data.user)

    if (data.user) {
      fetchBookmarks(data.user.id)
      subscribeToBookmarks(data.user.id)
    }
  }

  async function fetchBookmarks(userId: string) {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    setBookmarks(data || [])
  }

  async function addBookmark() {
    if (!title || !url || !user) return

    await supabase.from("bookmarks").insert([
      { title, url, user_id: user.id },
    ])

    setTitle("")
    setUrl("")
  }

  async function deleteBookmark(id: string) {
    await supabase.from("bookmarks").delete().eq("id", id)
  }

  function subscribeToBookmarks(userId: string) {
    supabase
      .channel("bookmarks")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        () => fetchBookmarks(userId)
      )
      .subscribe()
  }

  async function login() {
    await supabase.auth.signInWithOAuth({ provider: "google" })
  }

  async function logout() {
    await supabase.auth.signOut()
    setUser(null)
    setBookmarks([])
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Smart Bookmark App</h1>
          <button
            onClick={login}
            className="bg-blue-500 px-6 py-2 rounded hover:bg-blue-600"
          >
            Login with Google
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-2xl mx-auto space-y-6">

        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">
            Welcome {user.email}
          </h1>
          <button
            onClick={logout}
            className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg space-y-4">
          <h2 className="text-lg font-semibold">Add Bookmark</h2>
          <input
            className="w-full p-2 rounded bg-gray-700"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="w-full p-2 rounded bg-gray-700"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            onClick={addBookmark}
            className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
          >
            Add
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Your Bookmarks</h2>
          {bookmarks.map((bookmark) => (
            <div
              key={bookmark.id}
              className="bg-gray-800 p-4 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{bookmark.title}</p>
                <a
                  href={bookmark.url}
                  target="_blank"
                  className="text-blue-400"
                >
                  {bookmark.url}
                </a>
              </div>
              <button
                onClick={() => deleteBookmark(bookmark.id)}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}