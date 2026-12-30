"use client";
import { useEffect, useState, FormEvent, ReactNode } from "react";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { browserDb } from "@/lib/browser";

export default function Auth({ children }: { children: (s: Session, db: SupabaseClient) => ReactNode }) {
  const db = browserDb();
  const [session, setSession] = useState<Session | null>(null);
  const [mode, setMode] = useState<"in" | "up">("in");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!db) return;
    db.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = db.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [db]);
  if (!db) return <p className="card max-w-xl">Customer accounts are not switched on yet. The site owner needs to connect Supabase (see the setup guide).</p>;
  if (session) return <><p className="mb-6 text-sm">Signed in as {session.user.email}. <button className="underline text-accent" onClick={() => db.auth.signOut()}>Sign out</button></p>{children(session, db)}</>;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const creds = { email: String(f.get("email")), password: String(f.get("password")) };
    const { data, error } = mode === "in" ? await db!.auth.signInWithPassword(creds) : await db!.auth.signUp(creds);
    setMsg(error ? error.message : mode === "up" && !data.session ? "Check your email to confirm your account." : "");
  }
  return (
    <form onSubmit={submit} className="card grid max-w-md gap-4">
      <h2 className="font-display text-xl font-bold">{mode === "in" ? "Sign in" : "Create account"}</h2>
      <label className="text-sm font-medium">Email<input className="field" type="email" name="email" required autoComplete="email" /></label>
      <label className="text-sm font-medium">Password<input className="field" type="password" name="password" required minLength={8} autoComplete={mode === "in" ? "current-password" : "new-password"} /></label>
      <button className="btn">{mode === "in" ? "Sign in" : "Sign up"}</button>
      <button type="button" className="text-sm underline text-accent" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }}>{mode === "in" ? "New here? Create an account" : "Already registered? Sign in"}</button>
      <p role="status" className="text-sm">{msg}</p>
    </form>
  );
}
