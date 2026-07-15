'use client'
import { useEffect } from 'react'
import { initBrowserOtel } from '@/app/shared/otel/browser' 

export function OtelProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initBrowserOtel()
  }, [])
  return children
}