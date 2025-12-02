"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AlertTriangle, CheckCircle, Landmark, User, Hash, Banknote } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
});

export function BankAccountForm() {
  const [submissionStatus, setSubmissionStatus] = useState<"success" | "error" | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountHolderName: "",
      accountNumber: "",
      ifscCode: "",
      branchName: "",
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

  return (
    <Card className="w-full max-w-lg mx-auto shadow-2xl bg-card">
      <CardHeader>
        <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 rounded-full bg-primary/10">
                <Landmark className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline text-foreground">
            BankSim
            </CardTitle>
        </div>
        <CardDescription className="text-muted-foreground">
          A secure demo for account validation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Alert variant="destructive" className="mb-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>
            This is a demo app. <strong>Do NOT enter real bank details.</strong>
          </AlertDescription>
        </Alert>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="space-y-6">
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
            
            <div className="h-16">
              {submissionStatus === 'success' && (
                <Alert variant="success" className="animate-in fade-in">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Account Details Valid – Demo Account Activated
                  </AlertDescription>
                </Alert>
              )}

              {submissionStatus === 'error' && (
                 <Alert variant="destructive" className="animate-in fade-in">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    Invalid Details – Please Check Again
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              Activate Demo Account
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
