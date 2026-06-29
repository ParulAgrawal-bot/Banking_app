// app/(auth)/sign-in/page.tsx
import Authform from '@/components/Authform'
import React from 'react'

const SignIn = () => {
  return (
    <section className="flex-center size-full">
      <Authform type="sign-in" />
    </section>
  )
}

export default SignIn
