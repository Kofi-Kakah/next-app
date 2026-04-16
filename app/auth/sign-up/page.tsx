"use client";

import { Controller } from "react-hook-form";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpSchema } from "@/app/schemas/auth";
import { Field, FieldError, FieldGroup, FieldLabel, } from "@/components/ui/field";
import { Input } from "@/components/ui/input";



export default function SignUp() {
    const form = useForm({
        resolver: zodResolver(SignUpSchema),
        defaultValues: {
            email: "",
            password: "",
            name: ""
        }
    });


    return (
        <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>Create an account to get started.</CardDescription>
                <CardContent>
                    <form>
                        <FieldGroup>
                            <Controller name="email" control={form.control} render={(field, fieldState) => (
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input placeholder="Email" type="email" {...field} />
                                    {fieldState.error && ( <FieldError errors ={[fieldState.error.message]} />)}   
                                </Field>
                            )} />
                            <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input placeholder="Password" type="password" {...field} />
                                    {fieldState.error && ( <FieldError errors ={[fieldState.error.message]} />)}    
                                </Field>
                            )} />
                            <Controller name="name" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Full Name</FieldLabel>
                                    <Input placeholder="Name" {...field} />
                                    {fieldState.error && ( <FieldError errors ={[fieldState.error.message]} />)}    
                                </Field>
                            )} />
                        </FieldGroup>
                    </form>
                </CardContent>
            </CardHeader>
        </Card>
    );
}