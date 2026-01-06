import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { NeonButton } from "./NeonButton";
import { SERVICES } from "@shared/schema";
import { format } from "date-fns";
import { useCreateBooking } from "@/hooks/use-bookings";
import { Loader2, CheckCircle2 } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceId: string | null;
}

export function BookingModal({ isOpen, onClose, serviceId }: BookingModalProps) {
  const [step, setStep] = useState<"date" | "details" | "success">("date");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const service = SERVICES.find(s => s.id === serviceId);
  const { mutate, isPending } = useCreateBooking();

  const handleDateSelect = () => {
    if (date) setStep("details");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !serviceId) return;

    mutate({
      name: formData.name,
      email: formData.email,
      service: serviceId,
      date: date
    }, {
      onSuccess: () => setStep("success")
    });
  };

  const handleClose = () => {
    onClose();
    // Reset state after animation clears
    setTimeout(() => {
      setStep("date");
      setDate(undefined);
      setFormData({ name: "", email: "" });
    }, 300);
  };

  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-background/95 backdrop-blur-xl border-primary/20 text-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {step === "success" ? "Booking Confirmed" : `Book ${service.title}`}
          </DialogTitle>
        </DialogHeader>

        {step === "date" && (
          <div className="flex flex-col gap-6 py-4">
            <div className="bg-card/50 rounded-xl p-4 border border-white/5 flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border-0"
                disabled={(date) => date < new Date()}
                classNames={{
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  day_today: "bg-white/10 text-foreground",
                }}
              />
            </div>
            <NeonButton 
              onClick={handleDateSelect} 
              disabled={!date}
              className="w-full"
            >
              Select Date
            </NeonButton>
          </div>
        )}

        {step === "details" && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 py-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="John Doe"
                  className="bg-white/5 border-white/10 focus:border-primary/50 focus:ring-primary/20"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="john@example.com"
                  className="bg-white/5 border-white/10 focus:border-primary/50 focus:ring-primary/20"
                  required
                />
              </div>
              <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-sm text-primary-foreground/80">Selected Date</p>
                <p className="text-lg font-bold text-primary">{date ? format(date, "MMMM do, yyyy") : ""}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <NeonButton 
                type="button" 
                variant="outline" 
                onClick={() => setStep("date")}
                className="flex-1"
                disabled={isPending}
              >
                Back
              </NeonButton>
              <NeonButton 
                type="submit" 
                className="flex-1"
                disabled={isPending}
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="animate-spin" size={18} /> Processing
                  </span>
                ) : "Confirm Booking"}
              </NeonButton>
            </div>
          </form>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center gap-6 py-8">
            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-2">
              <CheckCircle2 size={40} />
            </div>
            <div className="text-center space-y-2">
              <p className="text-muted-foreground">We've sent a confirmation email to <span className="text-foreground font-medium">{formData.email}</span>.</p>
              <p className="text-muted-foreground">We'll see you on {date ? format(date, "MMMM do") : ""}!</p>
            </div>
            <NeonButton onClick={handleClose} className="w-full mt-4">
              Done
            </NeonButton>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
