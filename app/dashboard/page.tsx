import { createClient } from '../../lib/supabase/server'
import { redirect } from 'next/navigation'
import SignOutButton from './SignOutButton'
import Logo from './Logo'
import type { Task, Equipment, Regulation } from '../../lib/types/database'

function formatDate(dateStr: string | null) {
  if (!dateStr) return '—'
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function StatusBadge({ status }: { status: Task['status'] }) {
  const styles: Record<Task['status'], string> = {
    pending: 'bg-amber-100 text-amber-800',
    in_progress: 'bg-pes-lime/20 text-pes-dark',
    completed: 'bg-pes-dark/10 text-pes-dark',
  }
  const labels: Record<Task['status'], string> = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  let tasks: Task[] = []
  let equipment: Equipment[] = []
  let regulations: Regulation[] = []

  try {
    const tasksResponse = await supabase
      .from('tasks')
      .select(`
        id,
        title,
        status,
        due_date,
        equipment_id,
        requirement_id,
        equipment:equipment_id(name),
        requirement:requirement_id(description)
      `)
      .order('due_date', { ascending: true, nullsFirst: false })

    const tasksData = tasksResponse.data
    tasks = (tasksData ?? []).map((t: Record<string, unknown>) => ({
      id: t.id as string,
      title: t.title as string,
      status: t.status as Task['status'],
      due_date: t.due_date as string | null,
      equipment_id: t.equipment_id as string | null,
      requirement_id: t.requirement_id as string | null,
      equipment: Array.isArray(t.equipment) ? t.equipment[0] ?? null : (t.equipment as { name: string } | null),
      requirement: Array.isArray(t.requirement) ? t.requirement[0] ?? null : (t.requirement as { description: string } | null),
    }))
  } catch {
    tasks = []
  }

  try {
    const equipmentResponse = await supabase
      .from('equipment')
      .select('id, name')
      .order('name')
    equipment = equipmentResponse.data ?? []
  } catch {
    equipment = []
  }

  try {
    const regulationsResponse = await supabase
      .from('regulations')
      .select('id, title, description')
      .order('title')
    regulations = regulationsResponse.data ?? []
  } catch {
    regulations = []
  }

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-pes-dark focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>
      <header className="bg-pes-dark text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <Logo />
              <span className="text-sm text-white/90 hidden sm:inline" aria-label="Signed in as">
                {user.email}
              </span>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 py-8" tabIndex={-1}>
        <h1 className="text-2xl font-bold text-pes-dark mb-8">Dashboard</h1>

        <div className="space-y-10">
          <section aria-labelledby="tasks-heading">
            <h2 id="tasks-heading" className="text-lg font-semibold text-pes-dark mb-4">
              My Tasks
            </h2>
            <div className="bg-white rounded-lg border border-pes-gray-light overflow-hidden shadow-sm">
              {tasks.length === 0 ? (
                <p className="px-6 py-12 text-center text-pes-gray">
                  No tasks assigned to you.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-pes-gray-light">
                    <thead className="bg-pes-gray-light/50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-pes-dark uppercase tracking-wider">
                          Task
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-pes-dark uppercase tracking-wider">
                          Status
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-pes-dark uppercase tracking-wider">
                          Due Date
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-pes-dark uppercase tracking-wider">
                          Equipment
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-pes-dark uppercase tracking-wider">
                          Requirement
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-pes-gray-light">
                      {tasks.map((task) => (
                        <tr key={task.id} className="hover:bg-pes-lime/5 transition-colors">
                          <td className="px-6 py-4">
                            <span className="font-medium text-pes-dark">{task.title}</span>
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge status={task.status} />
                          </td>
                          <td className="px-6 py-4 text-sm text-pes-gray">
                            {formatDate(task.due_date)}
                          </td>
                          <td className="px-6 py-4 text-sm text-pes-gray">
                            {task.equipment?.name ?? '—'}
                          </td>
                          <td className="px-6 py-4 text-sm text-pes-gray max-w-xs">
                            {task.requirement?.description ?? '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="equipment-heading">
            <h2 id="equipment-heading" className="text-lg font-semibold text-pes-dark mb-4">
              Equipment
            </h2>
            <div className="bg-white rounded-lg border border-pes-gray-light overflow-hidden shadow-sm">
              {equipment.length === 0 ? (
                <p className="px-6 py-12 text-center text-pes-gray">
                  No equipment found.
                </p>
              ) : (
                <ul className="divide-y divide-pes-gray-light" role="list">
                  {equipment.map((item) => (
                    <li
                      key={item.id}
                      className="px-6 py-4 hover:bg-pes-lime/5 transition-colors"
                    >
                      <span className="font-medium text-pes-dark">{item.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section aria-labelledby="regulations-heading">
            <h2 id="regulations-heading" className="text-lg font-semibold text-pes-dark mb-4">
              Regulations
            </h2>
            <div className="bg-white rounded-lg border border-pes-gray-light overflow-hidden shadow-sm">
              {regulations.length === 0 ? (
                <p className="px-6 py-12 text-center text-pes-gray">
                  No regulations found.
                </p>
              ) : (
                <ul className="divide-y divide-pes-gray-light" role="list">
                  {regulations.map((reg) => (
                    <li key={reg.id} className="px-6 py-4 hover:bg-pes-lime/5 transition-colors">
                      <span className="font-medium text-pes-dark block">{reg.title}</span>
                      {reg.description && (
                        <p className="mt-1 text-sm text-pes-gray">{reg.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
