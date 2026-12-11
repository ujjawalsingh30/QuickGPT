import React, { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import Message from './Message'
import toast from 'react-hot-toast'

const modeOptions = [
  {
    value: 'text',
    label: 'Text',
    description: 'Chat & code (1 credit)',
  },
  {
    value: 'image',
    label: 'Image',
    description: 'Generate visual (2 credits)',
  },
]

const ChatBox = () => {
  const containerRef = useRef(null)
  const dropdownRef = useRef(null)

  const { selectedChat, theme, user, axios, token, setUser } = useAppContext()

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState('text')
  const [isPublished, setIsPublished] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const onSubmit = async (e) => {
    try {
      e.preventDefault()
      if (!user) return toast('Login to send message')
      if (!prompt.trim() || loading) return
      setLoading(true)
      const promptCopy = prompt
      setPrompt('')
      setMessages((prev) => [
        ...prev,
        { role: 'user', content: promptCopy, timestamp: Date.now(), isImage: false },
      ])

      const { data } = await axios.post(
        `/api/message/${mode}`,
        { chatId: selectedChat._id, prompt: promptCopy, isPublished },
        { headers: { Authorization: token } }
      )

      if (data.success) {
        setMessages((prev) => [...prev, data.reply])
        if (mode === 'image') {
          setUser((prev) => ({ ...prev, credits: prev.credits - 2 }))
        } else {
          setUser((prev) => ({ ...prev, credits: prev.credits - 1 }))
        }
      } else {
        toast.error(data.message)
        setPrompt(promptCopy)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages)
    }
  }, [selectedChat])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [messages])

  const currentMode = modeOptions.find((m) => m.value === mode)

  return (
    <div className='flex-1 flex flex-col justify-between mt-5 md:mt-10 xl:mx-30 max-md:mt-14 2xl:pr-40 px-4 md:px-0'>
      {/* Chat Messages */}
      <div ref={containerRef} className='flex-1 mb-5 overflow-y-scroll'>
        {messages.length === 0 && (
          <div className='h-full flex flex-col items-center justify-center gap-2 text-primary'>
            <img
              src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
              alt=''
              className='w-full max-w-56 sm:max-w-68'
            />
            <p className='mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white'>
              Ask me anything.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}

        {/* Three Dots Loading */}
        {loading && (
          <div className='loader flex items-center gap-1.5 my-3 ml-11'>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
          </div>
        )}
      </div>

      <div
        className={`flex justify-center overflow-hidden transition-all duration-300 ease-out ${
          mode === 'image'
            ? 'max-h-12 opacity-100 translate-y-0 mb-3'
            : 'max-h-0 opacity-0 translate-y-2 mb-0 pointer-events-none'
        }`}
      >
        <label className='inline-flex items-center gap-2 text-sm px-4 sm:px-0 cursor-pointer'>
          <p className='text-xs'>Publish Generated Image to Community</p>
          <input
            type='checkbox'
            className='cursor-pointer accent-purple-600'
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </label>
      </div>

      {/* Prompt Input Box */}
      <form
        onSubmit={onSubmit}
        className='bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-3xl py-3.5 px-5 mb-4 md:mb-10 mx-auto flex gap-4 items-center'
      >
        {/* Custom Mode Dropdown */}
        <div ref={dropdownRef} className='relative shrink-0'>
          <button
            type='button'
            onClick={() => setDropdownOpen((prev) => !prev)}
            className='inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium bg-white/80 dark:bg-[#23192e] text-gray-800 dark:text-primary border border-purple-200 dark:border-[#80609F]/40 hover:bg-white dark:hover:bg-[#57317C]/50 transition-all duration-200 cursor-pointer active:scale-95'
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                mode === 'image'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#A456F7]'
                  : 'bg-gradient-to-r from-[#A456F7] to-[#3D81F6]'
              }`}
            />
            <span>{currentMode.label}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${
                dropdownOpen ? 'rotate-180' : 'rotate-0'
              }`}
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path
                fillRule='evenodd'
                d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z'
                clipRule='evenodd'
              />
            </svg>
          </button>

          <div
            className={`absolute bottom-full left-0 mb-3 w-52 rounded-xl bg-white dark:bg-[#23192e] border border-gray-200 dark:border-[#80609F]/40 shadow-xl p-1.5 z-20 origin-bottom-left transition-all duration-200 ease-out ${
              dropdownOpen
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
            }`}
          >
            {modeOptions.map((opt) => {
              const active = opt.value === mode
              return (
                <button
                  key={opt.value}
                  type='button'
                  onClick={() => {
                    setMode(opt.value)
                    setDropdownOpen(false)
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-150 flex items-center justify-between cursor-pointer ${
                    active
                      ? 'bg-purple-50 dark:bg-[#57317C]/50 text-purple-700 dark:text-white'
                      : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-700 dark:text-gray-200'
                  }`}
                >
                  <div>
                    <p className='text-sm font-medium'>{opt.label}</p>
                    <p className='text-[11px] text-gray-500 dark:text-gray-400'>
                      {opt.description}
                    </p>
                  </div>
                  <span
                    className={`text-purple-600 dark:text-primary text-sm transition-all duration-150 ${
                      active ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    }`}
                  >
                    &#10003;
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <input
          onChange={(e) => setPrompt(e.target.value)}
          value={prompt}
          type='text'
          placeholder='Type your prompt here...'
          className='flex-1 w-full text-sm sm:text-base py-1 outline-none bg-transparent'
          required
        />

        <button disabled={loading} className='shrink-0 cursor-pointer'>
          <img
            src={loading ? assets.stop_icon : assets.send_icon}
            className='w-9 h-9'
            alt=''
          />
        </button>
      </form>
    </div>
  )
}

export default ChatBox
