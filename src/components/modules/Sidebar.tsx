'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function Sidebar() {
  const [isDark, setIsDark] = React.useState(true)

  // Initialize theme
  React.useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    if (newTheme) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <aside className='sticky top-0 z-50 flex h-20 w-full items-center justify-between bg-[#373B53] pr-6 md:h-screen md:w-[103px] md:flex-col md:rounded-r-[20px] md:pr-0'>
      {/* Logo */}
      <div className='relative flex h-full w-20 items-center justify-center overflow-hidden rounded-r-[20px] bg-[#7C5DFA] md:h-[103px] md:w-full md:rounded-r-none md:rounded-br-[20px]'>
        <div className='absolute bottom-0 h-1/2 w-full rounded-tl-[20px] bg-[#9277FF]' />
        <div className='relative z-10'>
          <Image src='/assets/logo.svg' alt='Logo' width={60} height={60} />
        </div>
      </div>

      <div className='flex items-center md:w-full md:flex-col'>
        {/* Theme Toggle */}
        <div className='mr-6 border-r border-[#494E6E] pr-6 md:mr-0 md:mb-8 md:flex md:w-full md:justify-center md:border-r-0 md:border-b md:pr-0 md:pb-8'>
          <Button
            variant='ghost'
            size='icon'
            onClick={toggleTheme}
            className='text-[#7E88C3] hover:bg-transparent hover:text-[#DFE3FA]'
          >
            {isDark ? <Sun className='h-5 w-5' /> : <Moon className='h-5 w-5' />}
          </Button>
        </div>

        {/* User Profile */}
        <div className='md:pb-6'>
          <Avatar className='h-8 w-8 cursor-pointer md:h-10 md:w-10'>
            <AvatarImage src='/assets/image-avatar.jpg' alt='User' />
            <AvatarFallback>UR</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </aside>
  )
}
