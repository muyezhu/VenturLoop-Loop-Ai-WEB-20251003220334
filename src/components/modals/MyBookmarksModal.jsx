"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, User, Briefcase, Folder } from "lucide-react"

const MyBookmarksModal = ({
  isOpen,
  onClose,
  bookmarkedFounders = [],
  bookmarkedInvestors = [],
  savedProjects = [],
}) => {
  const [activeTab, setActiveTab] = useState("founders")

  const tabs = [
    { id: "founders", label: "Founder Profile", icon: User },
    { id: "investors", label: "Investor Profile", icon: Briefcase },
    { id: "projects", label: "Saved Projects", icon: Folder },
  ]

  const renderList = (items, emptyMessage) => {
    if (items.length === 0) {
      return <div className="text-center p-8 text-gray-500 dark:text-gray-400">{emptyMessage}</div>
    }
    // This is a placeholder rendering. The actual implementation will depend on the data structure.
    return (
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="p-2 bg-gray-50 dark:bg-zinc-800 rounded">{item.name || `Item ${index + 1}`}</li>
        ))}
      </ul>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case "founders":
        return renderList(bookmarkedFounders, "No bookmarked founders yet.")
      case "investors":
        return renderList(bookmarkedInvestors, "No bookmarked investors yet.")
      case "projects":
        return renderList(savedProjects, "No saved projects yet.")
      default:
        return null
    }
  }

  if (!isOpen) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">My Bookmarks</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex-shrink-0 border-b border-gray-200 dark:border-zinc-800 px-2 sm:px-4">
          <div className="relative flex items-center justify-center sm:justify-start">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 sm:flex-initial sm:flex-grow-0 flex items-center justify-center gap-2 px-3 sm:px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

export default MyBookmarksModal