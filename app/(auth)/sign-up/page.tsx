// app/(auth)/sign-up/page.tsx
import Authform from '@/components/Authform'
import React from 'react'

const SignUp = () => {
  return (
    <section className="flex-center size-full">
      <Authform type="sign-up" />
    </section>
  )
}

export default SignUp
