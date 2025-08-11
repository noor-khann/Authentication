'use client';
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <main style={{ padding: 40 }}>
      {session ? (
        <>
          <p>Welcome, {session.user?.name}</p>
          <button onClick={() => signOut()}>Sign out</button>
        </>
      ) : (
        <>
          <p>You are not signed in</p>
          <button onClick={() => signIn("google")}>Sign in with Google</button>
          <button onClick={() => signIn("github")}>Sign in with GitHub</button>
        </>
      )}
    </main>
  );
}
