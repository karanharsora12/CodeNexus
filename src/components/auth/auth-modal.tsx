"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LoginModal } from "./login-modal";
import { RegisterModal } from "./register-modal";

export function AuthModal() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          className="rounded-full"
          onClick={() => setLoginOpen(true)}
        >
          Log In
        </Button>
        <Button
          variant="default"
          className="rounded-full"
          onClick={() => setRegisterOpen(true)}
        >
          Register
        </Button>
      </div>

      <LoginModal
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />

      <RegisterModal
        open={registerOpen}
        onOpenChange={setRegisterOpen}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
      />
    </>
  );
}
