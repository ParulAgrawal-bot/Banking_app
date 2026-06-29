"use client"
import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import * as yup from 'yup'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from 'react'
import { createClient } from "@/utils/supabase/browser"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { signIn, signUp } from "@/lib/actions/user.actions"

// ─── Validation Schema ────────────────────────────────────────────────────────
const baseSchema = {
  email: yup.string().email("Invalid email format").required("Email is required"),
  password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
}

const signUpSchema = yup.object({
  ...baseSchema,
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
})

const signInSchema = yup.object({
  ...baseSchema,
  firstName: yup.string().optional(),
  lastName: yup.string().optional(),
  address: yup.string().optional(),
  city: yup.string().optional(),
})

type FormValues = {
  email: string
  password: string
  firstName?: string
  lastName?: string
  address?: string
  city?: string
}

interface AuthformProps {
  type: 'sign-in' | 'sign-up'
}

const Authform = ({ type }: AuthformProps) => {
  const router = useRouter()
  const supabase = createClient()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const schema = type === 'sign-up' ? signUpSchema : signInSchema

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
    },
  })

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true)
    setErrorMsg(null)
    setSuccessMsg(null)

    try {
      // ── SIGN IN ──────────────────────────────────────────────────────────────
      if (type === 'sign-in') {
        const res = await signIn({
          email: data.email,
          password: data.password,
        })
        if (res?.error) {
          setErrorMsg(res.error)
        } else {
          router.push('/')
          router.refresh()
        }
      }

      // ── SIGN UP ──────────────────────────────────────────────────────────────
      if (type === 'sign-up') {
        const res = await signUp({
          email: data.email,
          password: data.password,
          firstName: data.firstName!,
          lastName: data.lastName!,
          address: data.address!,
          city: data.city!,
        })

        if (res?.error) {
          console.error("Sign-up error:", res.error)
          setErrorMsg(res.error)
        } else {
          if (res?.session) {
            router.push('/')
            router.refresh()
          } else {
            setSuccessMsg("Account created! Check your email to confirm your address, then sign in.")
          }
        }
      }
    } catch (err: any) {
      console.error("Auth error:", err)
      setErrorMsg("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="auth-form flex flex-col p-6 max-w-md mx-auto w-full">
      <header className="flex flex-col gap-2">
        <Link href="/" className="cursor-pointer flex items-center gap-2">
          <Image src="/icons/logo.svg" width={34} height={34} alt="Bankup logo" />
          <h1 className="text-26 font-ibm-plex-serif font-bold text-black-1">Bankup</h1>
        </Link>

        <div className="flex flex-col gap-1">
          <h1 className="text-24 lg:text-36 font-semibold text-gray-900 leading-tight">
            {type === "sign-in" ? "Sign In" : "Sign Up"}
          </h1>
          <p className="text-16 font-normal text-gray-600">Please enter your details</p>
        </div>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-3 flex flex-col gap-4">
        <FieldGroup className="flex flex-col gap-3">

          {/* ── Sign-up only fields ── */}
          {type === 'sign-up' && (
            <>
              <div className="flex gap-3">
                <Field className="flex-1">
                  <FieldLabel htmlFor="firstName">First Name</FieldLabel>
                  <Input {...register("firstName")} id="firstName" placeholder="John" />
                  {errors.firstName && (
                    <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
                  )}
                </Field>

                <Field className="flex-1">
                  <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
                  <Input {...register("lastName")} id="lastName" placeholder="Doe" />
                  {errors.lastName && (
                    <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
                  )}
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="address">Address</FieldLabel>
                <Input {...register("address")} id="address" placeholder="123 Main St" />
                {errors.address && (
                  <p className="text-sm text-red-500 mt-1">{errors.address.message}</p>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="city">City</FieldLabel>
                <Input {...register("city")} id="city" placeholder="Mumbai" />
                {errors.city && (
                  <p className="text-sm text-red-500 mt-1">{errors.city.message}</p>
                )}
              </Field>
            </>
          )}

          {/* ── Common fields ── */}
          <Field>
            <FieldLabel htmlFor="email">Email Address</FieldLabel>
            <Input
              {...register("email")}
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              {...register("password")}
              id="password"
              type="password"
              placeholder="Min. 8 characters"
              autoComplete={type === 'sign-in' ? 'current-password' : 'new-password'}
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
            )}
          </Field>
        </FieldGroup>

        {/* ── Feedback messages ── */}
        {errorMsg && (
          <div className="rounded-md bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-700">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="rounded-md bg-green-50 border border-green-200 px-4 py-2 text-sm text-green-700">
            {successMsg}
          </div>
        )}

        <div className="flex flex-col gap-4 mt-2">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />&nbsp;Loading...
              </>
            ) : type === 'sign-in' ? 'Sign In' : 'Sign Up'}
          </Button>
        </div>

        <footer className="flex justify-center gap-1 mt-2">
          <p className="text-14 font-normal">
            {type === 'sign-in' ? "Don't have an account?" : "Already have an account?"}
          </p>
          <Link
            href={type === 'sign-in' ? '/sign-up' : '/sign-in'}
            className="form-link text-blue-600 underline"
          >
            {type === 'sign-in' ? 'Sign up' : 'Sign in'}
          </Link>
        </footer>
      </form>
    </section>
  )
}

export default Authform
