import { useEffect, useMemo, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog.jsx"
import { Badge } from "@/components/ui/badge.jsx"
import {
  Bookmark,
  Users,
  Briefcase,
  Building2,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react"

const tabOrder = ["founders", "investors", "projects"]

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
    .slice(0, 2)

const EmptyState = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <h3 className="text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">{description}</p>
    </div>
  </div>
)

const FounderCard = ({ founder }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-sm font-semibold uppercase text-white">
          {getInitials(founder.name)}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{founder.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {founder.title} • {founder.startup}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 text-xs text-gray-500 dark:text-gray-400 sm:items-end">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-blue-500" />
          {founder.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          Focus: {founder.focusArea}
        </span>
      </div>
    </div>
    <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{founder.summary}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      {founder.tags?.map((tag) => (
        <Badge
          key={tag}
          variant="outline"
          className="border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-200"
        >
          {tag}
        </Badge>
      ))}
    </div>
  </div>
)

const InvestorCard = ({ investor }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-sm font-semibold uppercase text-white">
          {getInitials(investor.name)}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{investor.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {investor.role} • {investor.firm}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 text-xs text-gray-500 dark:text-gray-400 sm:items-end">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-emerald-500" />
          {investor.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5 text-indigo-500" />
          {investor.strategy}
        </span>
      </div>
    </div>
    <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{investor.summary}</p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {investor.focus?.map((focus) => (
        <Badge
          key={focus}
          variant="outline"
          className="border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200"
        >
          {focus}
        </Badge>
      ))}
      {investor.chequeSize && (
        <Badge className="bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/10 dark:bg-indigo-500/10 dark:text-indigo-200">
          {investor.chequeSize}
        </Badge>
      )}
    </div>
  </div>
)

const ProjectCard = ({ project }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <Badge className="bg-purple-500/10 text-purple-600 hover:bg-purple-500/10 dark:bg-purple-500/10 dark:text-purple-200">
            {project.category}
          </Badge>
          <span className="text-xs text-gray-500 dark:text-gray-400">Updated {project.updated}</span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-gray-900 dark:text-white">{project.name}</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
      </div>
      <div className="flex w-full gap-3 rounded-xl bg-gray-50 p-3 text-xs text-gray-600 dark:bg-zinc-800/80 dark:text-gray-300 sm:w-auto sm:flex-col">
        {project.metrics?.map((metric) => (
          <div key={metric.label} className="flex flex-1 flex-col">
            <span className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-500">{metric.label}</span>
            <span className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">{metric.value}</span>
          </div>
        ))}
      </div>
    </div>
    {project.tags?.length ? (
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="border-purple-200 bg-purple-50 text-purple-600 dark:border-purple-500/40 dark:bg-purple-500/10 dark:text-purple-200"
          >
            {tag}
          </Badge>
        ))}
      </div>
    ) : null}
  </div>
)

const contentComponents = {
  founders: (data) => (data.length ? data.map((item) => <FounderCard key={item.id} founder={item} />) : <EmptyState icon={Users} title="No founders bookmarked yet" description="Save founder profiles you want to keep an eye on so you can reconnect quickly." />),
  investors: (data) =>
    data.length
      ? data.map((item) => <InvestorCard key={item.id} investor={item} />)
      : <EmptyState icon={Building2} title="No investors saved" description="Bookmark investor profiles that match your thesis to stay ready for outreach." />,
  projects: (data) =>
    data.length
      ? data.map((item) => <ProjectCard key={item.id} project={item} />)
      : <EmptyState icon={Briefcase} title="No projects saved" description="Your saved deal flow and collaborations will show up here when you bookmark them." />,
}

const MyBookmarksModal = ({ isOpen, onClose, founders = [], investors = [], projects = [] }) => {
  const [activeTab, setActiveTab] = useState("founders")

  useEffect(() => {
    if (isOpen) {
      setActiveTab("founders")
    }
  }, [isOpen])

  const tabs = useMemo(
    () => [
      { id: "founders", label: "Founder Profiles", count: founders.length },
      { id: "investors", label: "Investor Profiles", count: investors.length },
      { id: "projects", label: "Saved Projects", count: projects.length },
    ],
    [founders.length, investors.length, projects.length]
  )

  const activeIndex = Math.max(tabOrder.indexOf(activeTab), 0)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-4xl overflow-hidden border-0 bg-white p-0 shadow-2xl dark:bg-zinc-950">
        <div className="flex h-full max-h-[85vh] flex-col">
          <DialogHeader className="border-b border-gray-100 px-6 pb-5 pt-6 dark:border-zinc-800">
            <div className="flex flex-wrap items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                <Bookmark className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-[200px]">
                <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-white">My Bookmarks</DialogTitle>
                <DialogDescription className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Switch between founders, investors, and saved projects without leaving your flow.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="px-6 pt-4">
            <div className="relative flex overflow-hidden rounded-full bg-gray-100 p-1 text-xs font-medium text-gray-500 dark:bg-zinc-900/80 dark:text-gray-400">
              <span
                className="absolute inset-y-1 rounded-full bg-white shadow-sm transition-all duration-300 ease-out dark:bg-zinc-800/80"
                style={{ width: `calc(100% / ${tabs.length})`, transform: `translateX(${activeIndex * 100}%)` }}
              />
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 flex-1 rounded-full px-3 py-2 transition-colors duration-200 ${
                    activeTab === tab.id ? "text-blue-600 dark:text-blue-300" : "hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  <div className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-2">
                    <span className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-500 sm:hidden">{tab.label}</span>
                    <span className="hidden text-xs sm:inline">{tab.label}</span>
                    <Badge
                      variant="outline"
                      className={`border-transparent bg-blue-500/10 text-[11px] font-medium leading-none text-blue-600 dark:bg-blue-500/10 dark:text-blue-200 ${
                        activeTab === tab.id ? "opacity-100" : "opacity-60"
                      }`}
                    >
                      {tab.count}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6 pt-4">
            <div key={activeTab} className="grid gap-4 animate-in fade-in-0 duration-200">
              {contentComponents[activeTab]?.({ founders, investors, projects }[activeTab])}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MyBookmarksModal
