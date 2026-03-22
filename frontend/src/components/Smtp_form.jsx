import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils";
export function Smtp_form({ open, onOpenChange, smtpCategory }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const data = Object.fromEntries(formData.entries());
    console.log("Collected SMTP data:", data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("sm:max-w-[425px] fixed top-[5%] translate-y-0", "animate-in slide-in-from-top duration-500")}>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{smtpCategory}</DialogTitle>
            <DialogDescription>
              Enter your SMTP details to configure this service.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="fromEmail" className="font-medium">
                From Email Address <span className="text-red-600">*</span>
              </Label>
              <Input
                id="fromEmail"
                name="fromEmail"
                placeholder="e.g. example@domain.com"
                type="email"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="emailPassword" className="font-medium">
                Email Password <span className="text-red-600">*</span>
              </Label>
              <Input
                id="emailPassword"
                name="emailPassword"
                placeholder="••••••••"
                type="password"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="fromName" className="font-medium">
                From Email Name <span className="text-red-600">*</span>
              </Label>
              <Input
                id="fromName"
                name="fromName"
                placeholder="e.g. John Doe"
                type="text"
                required
              />
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              className="bg-red-600 text-white hover:bg-yellow-500"
            >
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

