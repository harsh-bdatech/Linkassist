"use client";

import { useEffect, useState } from "react";
import { sendGTMEvent } from "@/lib/gtm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";

const initialState = { status: "idle" };

export function ContactForm() {
  const [state, setState] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setState({ status: "idle" });

    try {
      const formData = new FormData(e.target);

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      setState(result);

      if (result.status === "success") {
        // Track successful form submission
        sendGTMEvent({
          event: "contact_form_submitted",
          topic: selectedTopic,
          timestamp: new Date().toISOString(),
        });

        toast({
          title: "Message sent",
          description: result.message ?? "We'll be in touch soon.",
          descriptionClassName: "text-slate-700 dark:text-slate-300",
        });
        // Reset form
        e.target.reset();
        setSelectedTopic("");
      } else if (result.status === "error" && !result.fieldErrors) {
        // Track form submission error
        sendGTMEvent({
          event: "contact_form_error",
          error: result.message,
          timestamp: new Date().toISOString(),
        });

        toast({
          title: "Error",
          description:
            result.message ?? "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      setState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
        fieldErrors: null,
      });
      toast({
        title: "Network Error",
        description: "Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[rgba(15,20,26,0.08)] bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 text-center md:text-left">
        <span className="inline-block rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700">
          Send a message
        </span>
        <h2 className="mt-3 text-xl font-bold text-zinc-900">
          We&apos;ll reply within 1 - 2 business days
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          Tell us how we can help and we&apos;ll get back to you.
        </p>
      </div>

      {state.status === "success" && (
        <Alert className="mb-6 border-green-200 bg-green-50 text-green-800">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-900">Success</AlertTitle>
          <AlertDescription className="text-green-800">
            {state.message}
          </AlertDescription>
        </Alert>
      )}

      {state.status === "error" && !state.fieldErrors && (
        <Alert className="mb-6 border-red-200 bg-red-50 text-red-800">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-900">Error</AlertTitle>
          <AlertDescription className="text-red-800">
            {state.message}
          </AlertDescription>
        </Alert>
      )}

      {state.status === "error" && state.fieldErrors && (
        <Alert className="mb-6 border-amber-200 bg-amber-50 text-amber-800">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-900">Check details</AlertTitle>
          <AlertDescription className="text-amber-800">
            {state.message}
          </AlertDescription>
        </Alert>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            placeholder="Alex Johnson"
            aria-describedby="name-error"
            disabled={isSubmitting}
          />
          {state.fieldErrors?.name && (
            <p id="name-error" className="text-xs text-red-600">
              {state.fieldErrors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="alex@company.com"
            aria-describedby="email-error"
            disabled={isSubmitting}
          />
          {state.fieldErrors?.email && (
            <p id="email-error" className="text-xs text-red-600">
              {state.fieldErrors.email}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Company (optional)</Label>
          <Input
            id="company"
            name="company"
            placeholder="Company Inc."
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="topic">Topic</Label>
          <Select
            name="topic"
            value={selectedTopic}
            onValueChange={setSelectedTopic}
            disabled={isSubmitting}
          >
            <SelectTrigger id="topic" aria-describedby="topic-error">
              <SelectValue placeholder="Choose a topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="support">Support</SelectItem>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="partnerships">Partnerships</SelectItem>
              <SelectItem value="billing">Billing</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          {/* Hidden input to ensure the value is submitted */}
          <input type="hidden" name="topic" value={selectedTopic} />
          {state.fieldErrors?.topic && (
            <p id="topic-error" className="text-xs text-red-600">
              {state.fieldErrors.topic}
            </p>
          )}
        </div>

        <div className="md:col-span-2 space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="How can we help?"
            className="min-h-[140px]"
            aria-describedby="message-error"
            disabled={isSubmitting}
          />
          {state.fieldErrors?.message && (
            <p id="message-error" className="text-xs text-red-600">
              {state.fieldErrors.message}
            </p>
          )}
        </div>

        <div className="md:col-span-2 flex items-center justify-between">
          <p className="text-xs text-zinc-500">
            By contacting us you agree to our terms and privacy policy.
          </p>
          <Button
            type="submit"
            className="rounded-full bg-[#0A66C2] px-5 font-semibold text-white hover:bg-[#0959A9]"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              "Send message"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
