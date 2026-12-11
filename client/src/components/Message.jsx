import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import moment from 'moment'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Prism from 'prismjs'
import toast from 'react-hot-toast'

const CodeBlock = ({ className, children }) => {
  const [copied, setCopied] = useState(false)
  const match = /language-(\w+)/.exec(className || '')
  const lang = match ? match[1] : 'code'
  const codeText = String(children).replace(/\n$/, '')

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className='my-3 rounded-xl overflow-hidden border border-gray-800 bg-[#141218] text-gray-100 shadow-sm'>
      <div className='flex items-center justify-between px-4 py-2 bg-[#1e1a24] border-b border-gray-800 text-xs text-gray-400'>
        <span className='font-mono uppercase tracking-wider'>{lang}</span>
        <button
          type='button'
          onClick={handleCopy}
          className='hover:text-white transition-colors cursor-pointer'
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className='p-4 overflow-x-auto text-[13px] leading-relaxed m-0! bg-transparent!'>
        <code className={className}>{codeText}</code>
      </pre>
    </div>
  )
}

const Message = ({ message }) => {
  const [copiedReply, setCopiedReply] = useState(false)

  useEffect(() => {
    Prism.highlightAll()
  }, [message.content])

  const copyFullReply = () => {
    navigator.clipboard.writeText(message.content)
    setCopiedReply(true)
    toast.success('Copied to clipboard')
    setTimeout(() => setCopiedReply(false), 1800)
  }

  return (
    <div className='w-full'>
      {message.role === 'user' ? (
        <div className='flex items-start justify-end my-4 gap-2.5'>
          <div className='flex flex-col items-end gap-1.5 py-2.5 px-4 bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-white rounded-2xl rounded-tr-sm max-w-2xl shadow-sm'>
            <p className='text-sm leading-relaxed whitespace-pre-wrap'>
              {message.content}
            </p>
            <span className='text-[11px] text-white/75'>
              {moment(message.timestamp).fromNow()}
            </span>
          </div>
          <img
            src={assets.user_icon}
            alt='User'
            className='w-8 h-8 rounded-full shrink-0 mt-0.5'
          />
        </div>
      ) : (
        <div className='flex items-start gap-3 my-5 max-w-3xl'>
          <img
            src={assets.logo}
            alt='QuickGPT'
            className='w-8 h-8 rounded-lg shrink-0 mt-1 shadow-sm'
          />
          <div className='flex-1 min-w-0 flex flex-col gap-2 p-4 sm:p-5 bg-white dark:bg-[#1e1726]/90 border border-gray-200 dark:border-[#80609F]/35 rounded-2xl rounded-tl-sm shadow-sm'>
            {message.isImage ? (
              <img
                src={message.content}
                alt='Generated AI visual'
                className='w-full max-w-md rounded-xl border border-gray-200 dark:border-white/10'
              />
            ) : (
              <div className='text-sm text-gray-800 dark:text-gray-100 leading-relaxed break-words'>
                <Markdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    table: ({ children }) => (
                      <div className='my-4 overflow-x-auto rounded-xl border border-gray-200 dark:border-[#80609F]/35'>
                        <table className='w-full text-left border-collapse text-xs sm:text-sm'>
                          {children}
                        </table>
                      </div>
                    ),
                    thead: ({ children }) => (
                      <thead className='bg-purple-50 dark:bg-[#57317C]/35 text-gray-900 dark:text-white'>
                        {children}
                      </thead>
                    ),
                    tbody: ({ children }) => (
                      <tbody className='divide-y divide-gray-200 dark:divide-white/10'>
                        {children}
                      </tbody>
                    ),
                    tr: ({ children }) => (
                      <tr className='hover:bg-gray-50/80 dark:hover:bg-white/[0.03] transition-colors'>
                        {children}
                      </tr>
                    ),
                    th: ({ children }) => (
                      <th className='px-4 py-2.5 font-semibold border-b border-gray-200 dark:border-white/10'>
                        {children}
                      </th>
                    ),
                    td: ({ children }) => (
                      <td className='px-4 py-2.5 align-top text-gray-700 dark:text-gray-200'>
                        {children}
                      </td>
                    ),
                    h1: ({ children }) => (
                      <h1 className='text-xl font-bold mt-4 mb-2 text-gray-900 dark:text-white'>
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className='text-lg font-semibold mt-4 mb-2 text-gray-900 dark:text-white'>
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className='text-base font-semibold mt-3 mb-1.5 text-gray-900 dark:text-white'>
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className='my-2 leading-relaxed'>{children}</p>
                    ),
                    ul: ({ children }) => (
                      <ul className='list-disc pl-5 my-2 space-y-1.5'>
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className='list-decimal pl-5 my-2 space-y-1.5'>
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className='leading-relaxed'>{children}</li>
                    ),
                    strong: ({ children }) => (
                      <strong className='font-semibold text-gray-900 dark:text-white'>
                        {children}
                      </strong>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className='border-l-4 border-purple-500 pl-4 py-1 my-3 bg-purple-50/60 dark:bg-[#57317C]/20 rounded-r-lg text-gray-700 dark:text-gray-200'>
                        {children}
                      </blockquote>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target='_blank'
                        rel='noreferrer'
                        className='text-purple-600 dark:text-primary underline hover:opacity-80'
                      >
                        {children}
                      </a>
                    ),
                    hr: () => (
                      <hr className='my-4 border-gray-200 dark:border-white/10' />
                    ),
                    pre: ({ children }) => <>{children}</>,
                    code: ({ inline, className, children, ...props }) => {
                      const isBlock = !inline && (className || String(children).includes('\n'))
                      if (isBlock) {
                        return (
                          <CodeBlock className={className}>{children}</CodeBlock>
                        )
                      }
                      return (
                        <code
                          className='px-1.5 py-0.5 rounded bg-purple-100/80 dark:bg-[#57317C]/50 text-purple-800 dark:text-purple-200 text-[13px] font-mono'
                          {...props}
                        >
                          {children}
                        </code>
                      )
                    },
                  }}
                >
                  {message.content.replace(/<br\s*\/?>/gi, ' · ')}
                </Markdown>
              </div>
            )}

            <div className='flex items-center justify-between pt-2 mt-1 border-t border-gray-100 dark:border-white/10 text-[11px] text-gray-400 dark:text-[#B1A6C0]'>
              <span>{moment(message.timestamp).fromNow()}</span>
              {!message.isImage && (
                <button
                  type='button'
                  onClick={copyFullReply}
                  className='hover:text-purple-600 dark:hover:text-primary transition-colors cursor-pointer'
                >
                  {copiedReply ? 'Copied' : 'Copy answer'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Message
