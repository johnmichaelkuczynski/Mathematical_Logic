import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { SignedIn, SignedOut, SignIn } from "@clerk/clerk-react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LivingBook from "@/pages/living-book";

import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LivingBook} />

      <Route component={NotFound} />
    </Switch>
  );
}

function SignInScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4" data-testid="screen-signin">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-app-title">
          Living Book
        </h1>
        <p className="text-gray-600" data-testid="text-signin-subtitle">
          Sign in to explore the book with AI
        </p>
      </div>
      <SignIn
        routing="hash"
        appearance={{
          elements: {
            rootBox: "mx-auto",
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <SignedIn>
          <Router />
        </SignedIn>
        <SignedOut>
          <SignInScreen />
        </SignedOut>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
