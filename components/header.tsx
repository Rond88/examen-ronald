import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <div className="mb-4">
      <Link href="/">
        <Button variant="outline">Volver al Menú</Button>
      </Link>
    </div>
  );
}
