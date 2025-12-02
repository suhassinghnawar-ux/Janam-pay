
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AlertTriangle, CheckCircle, Landmark, User, Hash, Banknote, DollarSign, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { QrCodeDisplay } from "./qr-code-display";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  accountHolderName: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  accountNumber: z.string().regex(/^\d{10,16}$/, {
    message: "Account number must be 10-16 digits.",
  }),
  ifscCode: z.string().length(11, {
    message: "IFSC code must be exactly 11 characters.",
  }).transform(val => val.toUpperCase()),
  branchName: z.string().min(2, {
    message: "Branch name must be at least 2 characters.",
  }),
  securityDeposit: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive({ message: "Amount must be positive." })
  ),
  withdrawalAmount: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive({ message: "Amount must be positive." })
  ),
  accountType: z.enum(["savings", "checking"], {
    required_error: "You need to select an account type.",
  }),
});

export function BankAccountForm() {
  const [submissionStatus, setSubmissionStatus] = useState<"success" | "error" | null>(null);
  const { toast } = useToast();
  const walletAddress = "TAoFkMEmKajWAEdXxvTPWKuVPvuUjHRby1";


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountHolderName: "",
      accountNumber: "",
      ifscCode: "",
      branchName: "",
      securityDeposit: 0,
      withdrawalAmount: 0,
      accountType: "savings",
    },
  });

  useEffect(() => {
    if (form.formState.isDirty) {
      setSubmissionStatus(null);
    }
  }, [form.formState.isDirty]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Validated Demo Data:", values);
    setSubmissionStatus("success");
    form.reset();
  }

  function onInvalid() {
    setSubmissionStatus("error");
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(walletAddress);
    toast({
      title: "Copied!",
      description: "Wallet address copied to clipboard.",
    });
  };

  return (
    <Card className="w-full max-w-lg mx-auto shadow-2xl bg-card">
      <CardHeader>
        <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 rounded-full bg-primary/10">
                <Landmark className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline text-foreground">
            Janam Pay
            </CardTitle>
        </div>
        <CardDescription className="text-muted-foreground">
          Enter your bank details to activate your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="space-y-6">
            <FormField
              control={form.control}
              name="securityDeposit"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel>Security Deposit Amount</FormLabel>
                    <QrCodeDisplay />
                  </div>
                  <div className="relative">
                     <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <FormControl>
                        <Input type="number" placeholder="e.g. 500" {...field} className="pl-10" />
                     </FormControl>
                  </div>
                  <FormDescription>
                    Send to the address below.
                  </FormDescription>
                   <div className="flex items-center gap-2 rounded-md bg-muted p-2 text-sm">
                    <p className="flex-1 truncate font-mono text-xs">{walletAddress}</p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={copyToClipboard}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="withdrawalAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Withdrawal Amount</FormLabel>
                  <div className="relative">
                     <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <FormControl>
                        <Input type="number" placeholder="e.g. 100" {...field} className="pl-10" />
                     </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="accountHolderName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Holder Name</FormLabel>
                  <div className="relative">
                     <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <FormControl>
                        <Input placeholder="e.g. Jane Doe" {...field} className="pl-10" />
                     </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                   <div className="relative">
                     <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <FormControl>
                        <Input type="text" inputMode="numeric" pattern="\d{10,16}" placeholder="10 to 16 digits" {...field} className="pl-10" />
                     </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="ifscCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>IFSC Code</FormLabel>
                  <div className="relative">
                     <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <FormControl>
                        <Input placeholder="e.g. BANK0123456" {...field} onChange={(e) => field.onChange(e.target.value.toUpperCase())} maxLength={11} className="pl-10 uppercase" />
                     </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="branchName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Branch Name</FormLabel>
                  <div className="relative">
                     <Landmark className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <FormControl>
                        <Input placeholder="e.g. Main Street Branch" {...field} className="pl-10" />
                     </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="accountType"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Account Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="savings" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Savings
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="checking" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Checking
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="h-16">
              {submissionStatus === 'success' && (
                <Alert variant="success" className="animate-in fade-in">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Account Activated
                  </AlerDescription>
                </Alert>
              )}
              {submissionStatus === 'error' && (
                <Alert variant="destructive" className="animate-in fade-in">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    There was a problem with your submission. Please check the form and try again.
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <Button type="submit" className="w-full">
              Activate Account
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
