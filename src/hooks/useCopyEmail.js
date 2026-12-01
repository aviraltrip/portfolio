import { useEffect, useState, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

export const EMAIL_ADDRESS = "aviraltripathi25@gmail.com";

export const useCopyEmail = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeoutId);
  }, [copied]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      toast({
        title: "Email copied!",
        description: EMAIL_ADDRESS,
      });
    } catch {
      toast({
        title: "Could not copy email",
        description: EMAIL_ADDRESS,
        variant: "destructive",
      });
    }
  }, [toast]);

  return { copied, copyEmail, email: EMAIL_ADDRESS };
};
