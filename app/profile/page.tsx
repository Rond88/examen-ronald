import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Header } from "@/components/header";

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const { user } = session;

  async function handleSignOut() {
    "use server";
    await auth.api.signOut({
      headers: await headers(),
    });
    redirect("/sign-in");
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#b8cdb4] p-6">
      <div className="w-full max-w-3xl">
        <Header />

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Profile Page</CardTitle>
          </CardHeader>

          <Separator />

          <CardContent className="space-y-4 pt-6">
            <div>
              <span className="font-semibold">Email:</span> {user.email}
            </div>

            <div>
              <span className="font-semibold">Name:</span> {user.name}
            </div>

            <div>
              <span className="font-semibold">Image:</span>{" "}
              {user.image ? (
                <img
                  src={user.image}
                  alt="profile"
                  className="mt-2 w-20 h-20 rounded-full object-cover"
                />
              ) : (
                "No image"
              )}
            </div>
            {/* ver role */}
            <div>
              <span className="font-semibold">Role:</span> {user.role}
            </div>

            {/* ver phone */}
            <div>
              <span className="font-semibold">Phone:</span>{" "}
              {user.phone || "sin teléfono"}
            </div>

            <div className="pt-6 space-y-3">
              <form action={handleSignOut}>
                <Button className="w-full">Sign Out</Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
