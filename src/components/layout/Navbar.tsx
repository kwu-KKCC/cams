"use client";

import { useMockCurrentUser } from "@/hooks/useMockData";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function Navbar() {
  const router = useRouter();
  const currentUser = useMockCurrentUser();

  const handleSignOut = () => {
    router.push("/login");
  };

  return (
    <nav className="border-b bg-white">
      <div className="flex items-center justify-between h-16 px-6">
        <h1 className="text-xl font-bold text-blue-600">🏥 CAMS</h1>

        {currentUser && (
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="font-medium">{currentUser.name}</p>
              <p className="text-gray-500 text-xs">{currentUser.role}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
            >
              Sign Out
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
