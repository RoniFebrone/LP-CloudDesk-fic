'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Como funciona a IA do CloudDesk?',
    answer:
      'Nossa IA utiliza aprendizado de máquina para analisar seus padrões de trabalho, priorizar tarefas automaticamente, sugerir prazos realistas e organizar seu fluxo de trabalho de forma inteligente. Quanto mais você usa, mais ela aprende sobre suas preferências.',
  },
  {
    question: 'Posso usar o CloudDesk em equipe?',
    answer:
      'Sim! O plano Pro permite até 5 usuários trabalhando em colaboração em tempo real. O plano Enterprise oferece usuários ilimitados com recursos avançados de gerenciamento de equipe.',
  },
  {
    question: 'Meus dados estão seguros?',
    answer:
      'Absolutamente. Utilizamos criptografia de ponta a ponta, servidores seguros e seguimos os mais altos padrões de segurança (SOC 2, GDPR). Seus dados nunca são compartilhados com terceiros.',
  },
  {
    question: 'Posso cancelar a qualquer momento?',
    answer:
      'Sim, você pode cancelar sua assinatura a qualquer momento sem taxas ou multas. Você continuará tendo acesso até o final do período pago.',
  },
  {
    question: 'O CloudDesk funciona offline?',
    answer:
      'Sim! O CloudDesk funciona offline e sincroniza automaticamente quando você volta a ter conexão com a internet. Todas as suas alterações são salvas localmente primeiro.',
  },
  {
    question: 'Há limite de tarefas no plano Free?',
    answer:
      'O plano Free permite até 50 tarefas ativas. Se precisar de mais, você pode fazer upgrade para o plano Pro que oferece tarefas ilimitadas.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
}

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Perguntas{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                frequentes
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Encontre respostas para as dúvidas mais comuns sobre o CloudDesk.
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

