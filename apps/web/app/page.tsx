'use client'

import { useState, useEffect } from 'react'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { useTranslation } from 'react-i18next'
import '@/lib/i18n'

export default function Home() {
  const { t } = useTranslation()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Todozo</h1>
          <LanguageSwitcher />
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('welcome.title')}
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              {t('welcome.subtitle')}
            </p>
            <div className="flex gap-4">
              <button className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition">
                {t('welcome.getStarted')}
              </button>
              <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
                {t('welcome.learnMore')}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-bold mb-2">{t('features.tasks.title')}</h3>
              <p className="text-gray-600">{t('features.tasks.description')}</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2">{t('features.social.title')}</h3>
              <p className="text-gray-600">{t('features.social.description')}</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-2">{t('features.ai.title')}</h3>
              <p className="text-gray-600">{t('features.ai.description')}</p>
            </div>
          </div>

          <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-bold mb-4">{t('api.title')}</h3>
            <p className="text-gray-600 mb-4">{t('api.description')}</p>
            <div className="bg-gray-100 p-4 rounded-lg">
              <code className="text-sm">
                API URL: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}
              </code>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

