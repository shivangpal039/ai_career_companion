import React from 'react'

export const Icon = () => {
  return (
<div class="flex items-center gap-3 ml-5">
  {/* <!-- Logo Icon --> */}
  <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-indigo-200">
    <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.818V8.046a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  </div>
  {/* <!-- Typography --> */}

  <div
  className='flex flex-col'
  >

  <span class="text-xl font-bold tracking-tight text-white">
    Career <span class="text-blue-800">Compass</span>
  </span>
  <span class="text-[10px] font-semibold tracking-widest text-slate-400 uppercase mt-1">
      AI Career Guide
    </span>
  </div>
</div>
  )
}
