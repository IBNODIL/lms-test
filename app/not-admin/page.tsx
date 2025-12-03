import { Card, CardHeader } from "@/components/ui/card";
import { ShieldX } from "lucide-react";

export default function NotAdminPage() {
  return (
    <div className="min-h-screen flex item-center justify-center">
      <Card className="max-w-md">
        <CardHeader>
          <div>
            <ShieldX className="size-16 text-destructive"/>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}