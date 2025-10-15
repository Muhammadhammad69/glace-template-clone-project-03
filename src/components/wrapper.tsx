import React from 'react'

export const Wrapper = ({children}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <section className="w-full 2xl:max-w-[1400px] px-4 xs:px-6 2xl:px-0 mx-auto">
{children}
    </section>
  )
}
