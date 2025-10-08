'use client'

import { Button } from '@/components/common'
import GridShape from '@/components/ui/GridShape'
import { setAuthStore } from '@/stores/useAuthStore'
import { RouteEnum } from '@/types/route'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

// JUST FAKE PAGE. SO I DONT SEPARATE THIS PAGE TO COMPONENTS

export default function LoginPage() {
  const router = useRouter()
  const handleLogin = () => {
    setAuthStore({ isAuthenticated: true })
    router.push(RouteEnum.RECOMMEND)
  }

  return (
    <div className="relative flex h-screen w-full flex-col justify-center px-4 sm:p-0 lg:flex-row">
      <div className="flex w-full flex-1 flex-col lg:w-1/2">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
          <div>
            <div className="mb-5 sm:mb-8">
              <h1 className="text-title-sm sm:text-title-md mb-2 font-semibold text-gray-800">Sign In</h1>
              <p className="text-sm text-gray-500">Welcome to Healthy Website!</p>
            </div>
            <Button
              variant="secondary"
              className="h-11 w-full bg-[#f2f4f7] px-15 text-sm text-black"
              rounded="lg"
              onClick={handleLogin}
            >
              Login to to access
            </Button>
            <div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-1 sm:gap-5"></div>
              <div className="relative py-3 sm:py-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white p-2 text-gray-400 sm:px-5 sm:py-2">More Information</span>
                </div>
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">Healthy</h3>
              <p className="text-theme-sm mb-4 text-gray-500">
                A healthy website built for healthy people. Here you can find all the information you need to stay
                healthy. About the food, the exercise, the beauty, the health, the diary, the recommendation.
                <br />
                We are a team of healthy people who are passionate about helping others stay healthy.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden h-full w-full items-center bg-[#161950] lg:grid lg:w-1/2">
        <div className="relative z-1 flex items-center justify-center">
          <GridShape />
          <div className="flex max-w-xs flex-col items-center">
            <Link href="/" className="mb-4 block">
              <Image width={231} height={48} src="/images/logo.svg" alt="Logo" />
            </Link>
            <p className="text-center text-white">
              A healthy website built for healthy people. Here you can find all the information you need to stay
              healthy. About the food, the exercise, the beauty, the health, the diary, the recommendation.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
