import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function ResellerForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest("POST", "/api/reseller", data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Application submitted!",
        description: "Thank you for your interest. We'll review your application and get back to you within 48 hours.",
      });
      setFormData({ name: "", email: "", phone: "", location: "", message: "" });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="name" className="mb-2 block">
          Full Name
        </Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          required
          data-testid="input-name"
          className="rounded-lg"
        />
      </div>
      <div>
        <Label htmlFor="email" className="mb-2 block">
          Email Address
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
          data-testid="input-email"
          className="rounded-lg"
        />
      </div>
      <div>
        <Label htmlFor="phone" className="mb-2 block">
          Phone Number
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+27 XX XXX XXXX"
          required
          data-testid="input-phone"
          className="rounded-lg"
        />
      </div>
      <div>
        <Label htmlFor="location" className="mb-2 block">
          Location
        </Label>
        <Input
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="City, Province"
          required
          data-testid="input-location"
          className="rounded-lg"
        />
      </div>
      <div>
        <Label htmlFor="message" className="mb-2 block">
          Tell us about yourself
        </Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Why do you want to become a reseller? What experience do you have?"
          rows={5}
          required
          data-testid="input-message"
          className="rounded-lg resize-none"
        />
      </div>
      <Button 
        type="submit" 
        size="lg" 
        className="w-full rounded-full" 
        data-testid="button-submit"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}
