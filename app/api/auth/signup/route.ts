import { NextResponse } from 'next/server'
import { signUp } from '@/lib/actions/user.actions'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const user = await signUp(body)
    if (!user) return NextResponse.json({ error: 'User creation failed' }, { status: 500 })
    return NextResponse.json(user)
  } catch (err: any) {
    console.error('API signup error:', err)
    return NextResponse.json({ error: err?.message || 'Server error' }, { status: 500 })
  }
}
