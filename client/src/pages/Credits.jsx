import React, { useEffect, useState } from 'react'
import moment from 'moment'
import Loading from './Loading'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Credits = () => {
  const [plans, setPlans] = useState([])
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const { token, axios } = useAppContext()

  const fetchCreditsData = async () => {
    try {
      const [plansRes, txRes] = await Promise.all([
        axios.get('/api/credit/plan', { headers: { Authorization: token } }),
        axios.get('/api/credit/transactions', {
          headers: { Authorization: token },
        }),
      ])

      if (plansRes.data.success) {
        setPlans(plansRes.data.plans)
      } else {
        toast.error(plansRes.data.message || 'Failed to fetch plans.')
      }

      if (txRes.data.success) {
        setTransactions(txRes.data.transactions)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const purchasePlan = async (planId) => {
    try {
      const { data } = await axios.post(
        '/api/credit/purchase',
        { planId },
        { headers: { Authorization: token } }
      )
      if (data.success) {
        window.location.href = data.url
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchCreditsData()
  }, [])

  if (loading) return <Loading />

  return (
    <div className='flex-1 h-screen overflow-y-scroll px-4 sm:px-6 lg:px-8 py-12 pt-14'>
      <div className='max-w-6xl mx-auto space-y-16'>
        {/* Plans */}
        <div>
          <h2 className='text-3xl font-semibold text-center mb-10 text-gray-800 dark:text-white'>
            Credit Plans
          </h2>

          <div className='flex flex-wrap justify-center gap-8'>
            {plans.map((plan) => (
              <div
                key={plan._id}
                className={`border border-gray-200 dark:border-purple-700 rounded-lg shadow hover:shadow-lg transition-shadow p-6 min-w-[290px] flex-1 max-w-sm flex flex-col ${
                  plan._id === 'pro'
                    ? 'bg-purple-50 dark:bg-purple-900'
                    : 'bg-white dark:bg-transparent'
                }`}
              >
                <div className='flex-1'>
                  <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-2'>
                    {plan.name}
                  </h3>
                  <p className='text-2xl font-bold text-purple-600 dark:text-purple-300 mb-4'>
                    ${plan.price}
                    <span className='text-base font-normal text-gray-600 dark:text-purple-200'>
                      {' '}
                      / {plan.credits} Credits
                    </span>
                  </p>
                  <ul>
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className='list-disc list-inside text-sm text-gray-700 dark:text-purple-200 space-y-1 leading-6'
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() =>
                    toast.promise(purchasePlan(plan._id), {
                      loading: 'Processing...',
                    })
                  }
                  className='mt-6 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-medium py-2 rounded transition-colors cursor-pointer'
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Purchase History */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-xl font-semibold text-gray-800 dark:text-white'>
              Purchase History
            </h3>
            <span className='text-xs text-gray-500 dark:text-gray-400'>
              {transactions.length}{' '}
              {transactions.length === 1 ? 'transaction' : 'transactions'}
            </span>
          </div>

          {transactions.length === 0 ? (
            <div className='p-8 text-center rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1e1726]/70 text-sm text-gray-500 dark:text-gray-400'>
              No purchases yet. Choose a plan above to add credits to your account.
            </div>
          ) : (
            <div className='overflow-x-auto rounded-xl border border-gray-200 dark:border-[#80609F]/30 bg-white dark:bg-[#1e1726]/80 shadow-sm'>
              <table className='w-full text-left border-collapse text-sm'>
                <thead className='bg-gray-50 dark:bg-[#57317C]/30 text-gray-700 dark:text-gray-200 text-xs uppercase tracking-wider'>
                  <tr>
                    <th className='px-5 py-3.5 font-semibold'>Plan</th>
                    <th className='px-5 py-3.5 font-semibold'>Credits</th>
                    <th className='px-5 py-3.5 font-semibold'>Amount</th>
                    <th className='px-5 py-3.5 font-semibold'>Status</th>
                    <th className='px-5 py-3.5 font-semibold'>Date</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-200 dark:divide-white/10'>
                  {transactions.map((tx) => (
                    <tr
                      key={tx._id}
                      className='hover:bg-gray-50/70 dark:hover:bg-white/[0.03] transition-colors'
                    >
                      <td className='px-5 py-3.5 font-medium capitalize text-gray-900 dark:text-white'>
                        {tx.planId}
                      </td>
                      <td className='px-5 py-3.5 text-purple-600 dark:text-primary font-medium'>
                        +{tx.credits}
                      </td>
                      <td className='px-5 py-3.5 text-gray-700 dark:text-gray-200'>
                        ${tx.amount}
                      </td>
                      <td className='px-5 py-3.5'>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            tx.isPaid
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                          }`}
                        >
                          {tx.isPaid ? 'Paid' : 'Pending'}
                        </span>
                      </td>
                      <td className='px-5 py-3.5 text-gray-500 dark:text-gray-400 text-xs'>
                        {moment(tx.createdAt).format('MMM D, YYYY · h:mm A')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Credits
