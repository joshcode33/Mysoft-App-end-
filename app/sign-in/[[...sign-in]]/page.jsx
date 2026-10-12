import { Suspense } from "react";
import SignInForm from "@/components/auth/SignInForm";

export const metadata = {
  title: "Connexion",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-base-200 px-6 py-24">
      <div className="mx-auto flex max-w-md justify-center">
        <Suspense>
          <SignInForm />
        </Suspense>
      </div>
    </main>
  );
}
