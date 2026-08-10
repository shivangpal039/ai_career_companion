import React from 'react'
import { Sparkles } from "lucide-react";
import { Grip } from "lucide-react";
import { Trash2 } from "lucide-react";

export const ResumeBuilder = () => {
  return (
  <div
    className='flex-1 h-[170vh] bg-[#0b0f1c]'
  >
      <div
        className='w-full h-20 flex justify-between'
      >

        <div
          className='ml-10 mt-4'
        >
          <div
            className='text-3xl text-amber-50 font-bold mb-2'
          >
              Resume Builder
            </div>
            <span
            className='text-[16px] text-gray-400'
            >
              Build ATS friendly resume with live prevew
            </span>
          </div>

          <div
          className=' gap-3 mt-10'
          >
            <button
            className='text-[18px] font-bold text-amber-50 w-40 rounded-xl hover:text-green-400 hover:bg-gray-700 h-12 cursor-pointer mr-4'
            >
              Templates
            </button>
            <button
            className='text-[18px] font-bold text-amber-50 bg-blue-600 w-44 h-12 rounded-xl hover:bg-blue-500 cursor-pointer mr-10'
            >
              Download PDF
            </button>
          </div>
            
        </div>

        <div
        className='flex h-[150vh] gap-6'
        >
          <div
          className='w-[580px]  h-][150vh] border-2 border-gray-700 ml-10 mt-6 rounded-2xl'
          >
            <div
            className='text-[16px] font-bold text-amber-50 flex gap-6 border-b border-gray-700 h-14 items-center'
            >
              <div
              className='ml-4 cursor-pointer hover:text-green-400'
              >Content</div>
              <div
              className='cursor-pointer hover:text-green-400'
              >Design</div>
            </div>

            <div
            className='text-amber-50 text-[16px] ml-4 mt-2'
            >Personal detail</div>


            <form action=""
            className='grid grid-cols-1 md:grid-cols-2 ml-5'
            >

              <div
              className='mt-5 ml-4 flex flex-col'
              >
                <label 
                htmlFor="fullname"
                className='text-amber-50 text-[18px] font-serif'
                >fullname</label>
                <input type="text" name="" id="" 
                className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                />
              </div>

              <div
              className='mt-5 ml-4 flex flex-col'
              >
                <label 
                htmlFor="fullname"
                className='text-amber-50 text-[18px] font-serif'
                >Title</label>
                <input type="text" name="" id="" 
                className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                />
              </div>

              <div
              className='mt-5 ml-4 flex flex-col'
              >
                <label 
                htmlFor="fullname"
                className='text-amber-50 text-[18px] font-serif'
                >Email</label>
                <input type="email" name="" id="" 
                className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                />
              </div>

              <div
              className='mt-5 ml-4 flex flex-col'
              >
                <label 
                htmlFor="fullname"
                className='text-amber-50 text-[18px] font-serif'
                >Phone no.</label>
                <input type="tel" name="" id="" inputMode="numeric" 
                className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                />
              </div>
                            
              <div
              className='mt-5 ml-4 flex flex-col'
              >
                <label 
                htmlFor="fullname"
                className='text-amber-50 text-[18px] font-serif'
                >Linked In</label>
                <input type="tel" name="" id="" inputMode="numeric" 
                className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                />
              </div>
              <div
              className='mt-5 ml-4 flex flex-col'
              >
                <label 
                htmlFor="fullname"
                className='text-amber-50 text-[18px] font-serif'
                >Git hub</label>
                <input type="tel" name="" id="" inputMode="numeric" 
                className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                />
              </div>

              <div
              className='mt-5 flex flex-col ml-4 md:col-span-2 mr-4 '
              >
                <div
                className='flex justify-between mb-2'
                >
                  <label 
                  htmlFor="professional summary"
                  className='text-amber-50 font-bold text-[18px]'
                  >Professional Summary</label>

                  <button
                  type="button"
                  className="text-green-400 font-bold text-[14px] hover:text-green-300 flex gap-2 cursor-pointer"
                  >
                  <Sparkles size={18} />
                  AI Generate
                  </button>
                </div>
                <textarea 
                name="" id=""
                className='border border-gray-700 focus:border-green-400 outline-none h-32 resize-none focus:text-green-400'
                >
                </textarea>
              </div>

              <div
              className='mt-5 flex flex-col ml-4 md:col-span-2 mr-4 '
              >
                <div
                className='flex justify-between mb-2'
                >
                  <label 
                  htmlFor="professional summary"
                  className='text-amber-50 font-bold text-[18px]'
                  >Experiance</label>


                  <button
                  type="button"
                  className="text-blue-400 font-bold text-[26px] hover:text-green-300 flex gap-2 cursor-pointer"
                  >
                  
                   +
                  </button>
                </div>

                <div
                className='border border-gray-700  outline-none h-46 resize-none  rounded-2xl'
                >
                  <div
                  className='flex justify-between mt-2 mr-3 ml-3'
                  >
                    <div
                    className='text-amber-50'
                    >
                    <Grip size={20} className="rotate-90" /></div>
                    <button
                    className='text-red-900'
                    ><Trash2 size={20} /></button>
                  </div>

                  <div
                  className='grid grid-cols-1 md:grid-cols-2 ml-2'
                  >

                    <div
                    className='mt-2 ml-2 flex flex-col'
                    >
                      <label htmlFor=""
                      className='text-[14px] text-gray-400 font-serif'
                      >Role</label>
                      <input type="text" name="" id=""
                      className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                      />
                    </div>

                    <div
                    className='mt-2 ml-2 flex flex-col'
                    >
                      <label htmlFor=""
                      className='text-[14px] text-gray-400 font-serif'
                      >Role</label>
                      <input type="text" name="" id=""
                      className='w-60 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                      />
                    </div>

                    <div
                    className='mt-2 ml-2 flex flex-col'
                    >
                      <label htmlFor=""
                      className='text-[14px] text-gray-400 font-serif'
                      >Role</label>
                      <input type="text" name="" id=""
                      className='w-124 border border-gray-700 h-8 rounded mt-2 outline-none focus:border-green-400 focus:text-green-400'
                      />
                    </div>
                          
                  </div>

                </div>

                <div
                className=''
                >
                  <div
                  className=''
                  >
                    <div
                    className='flex justify-between mt-4'
                    >
                      <label htmlFor=""
                      className='text-gray-400'
                      >frontend</label>
                      <button
                      className="text-blue-400 font-bold text-[26px] hover:text-green-300 flex gap-2 cursor-pointer mr-3"
                      >+</button>
                    </div>
                    
                    
                  </div>
                  <div></div>
                  <div></div>
                </div>

              </div>



            </form>

          </div>

          <div
          className='w-[580px]  h-screen border-2 border-gray-700 mt-6 rounded-2xl'
          >
            
          </div>
        </div>


      <div>

    </div>  
  </div>
  )
}
