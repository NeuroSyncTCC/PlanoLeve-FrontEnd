import '../css/Restrita.css'
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  House,
  LayoutDashboard,
  NotebookPen,
  Plus,
  Search,
  Settings,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'

type Task = {
  id: number
  date: string
  label: string
  time: string
  checked: boolean
  color: 'orange' | 'green' | 'blue' | 'purple'
}

const initialTasks: Task[] = []

const weekdays = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
const monthFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })

const dateKey = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)

export function HomeRestrita() {
  const today = new Date()
  const [selectedDate, setSelectedDate] = useState(dateKey(today))
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(today))
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [newTaskLabel, setNewTaskLabel] = useState('')
  const [newTaskTime, setNewTaskTime] = useState('00:00')
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [openTaskMenuId, setOpenTaskMenuId] = useState<number | null>(null)
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)
  const [editTaskLabel, setEditTaskLabel] = useState('')
  const [editTaskTime, setEditTaskTime] = useState('00:00')

  const dayTasksMap = useMemo(() => {
    return tasks.reduce<Record<string, Task[]>>((acc, task) => {
      if (!acc[task.date]) {
        acc[task.date] = []
      }

      acc[task.date].push(task)
      return acc
    }, {})
  }, [tasks])

  const calendarDays = useMemo(() => {
    const firstDay = startOfMonth(currentMonth)
    const firstCell = new Date(firstDay)
    firstCell.setDate(firstCell.getDate() - firstDay.getDay())

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(firstCell)
      date.setDate(firstCell.getDate() + index)
      return {
        date,
        key: dateKey(date),
        isCurrentMonth: date.getMonth() === currentMonth.getMonth(),
      }
    })
  }, [currentMonth])

  const selectedTasks = dayTasksMap[selectedDate] ?? []

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, checked: !task.checked } : task,
      ),
    )
  }

  const addTask = () => {
    const label = newTaskLabel.trim()

    if (!label) return

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        date: selectedDate,
        label,
        time: newTaskTime || '00:00',
        checked: false,
        color: 'purple',
      },
    ])
    setNewTaskLabel('')
    setNewTaskTime('00:00')
    setShowTaskForm(false)
  }

  const startEditingTask = (task: Task) => {
    setEditingTaskId(task.id)
    setEditTaskLabel(task.label)
    setEditTaskTime(task.time)
    setOpenTaskMenuId(null)
  }

  const saveTaskEdit = () => {
    const label = editTaskLabel.trim()

    if (!label || editingTaskId === null) return

    setTasks((current) =>
      current.map((task) =>
        task.id === editingTaskId
          ? { ...task, label, time: editTaskTime || '00:00' }
          : task,
      ),
    )
    setEditingTaskId(null)
  }

  const deleteTask = (id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id))
    setOpenTaskMenuId(null)
  }

  const agendaHeading = useMemo(() => {
    const date = new Date(`${selectedDate}T00:00:00`)
    return `${weekdays[date.getDay()]}, ${date.getDate()} de ${monthFormatter.format(date).split(' de ')[0]}`
  }, [selectedDate])

  const changeMonth = (offset: number) => {
    setCurrentMonth((month) => new Date(month.getFullYear(), month.getMonth() + offset, 1))
  }

  return (
    <div className="restrita-page">
      <aside className="Navbar-Lateral">

        <Link className='linklogo' to="/">
            <button id='logores'><span className="planol">Plano</span><span className="levep">Leve</span></button>
        </Link>

        <div id="Div1">
          <div className="search-box">
            <input type="text" id="pesquisa" placeholder="Pesquisar..." />
            <Search className="search-icon" />
          </div>
        </div>

        <div className="btn-group">
          <button className="btn1" aria-label="Notificações">
            <Bell />
          </button>
          <button className="btn1" aria-label="Mais opções">
            <Ellipsis />
          </button>
        </div>

        <div id="Nav-Bar">
          <NavLink end to="/Restrita" className={({ isActive }) => (isActive ? 'AlinhaIcon active' : 'AlinhaIcon')}>
            <House />
            Inicio
          </NavLink>
          <NavLink to="/Notas" className={({ isActive }) => (isActive ? 'AlinhaIcon active' : 'AlinhaIcon')}>
            <NotebookPen />
            Notas
          </NavLink>
          <NavLink to="/Dashboard" className={({ isActive }) => (isActive ? 'AlinhaIcon active' : 'AlinhaIcon')}>
            <LayoutDashboard />
            Dashboard
          </NavLink>
          <NavLink to="/Configuracao" className={({ isActive }) => (isActive ? 'AlinhaIcon active' : 'AlinhaIcon')}>
            <Settings />
            Configuração
          </NavLink>
        </div>
      </aside>

      <div id="Div2">
        <header className="calendar-header">
          <div className="header-title">
            <h2>Calendário</h2>
            <p>Visualize e organize suas tarefas e rotinas.</p>
          </div>

          <div className="header-actions">
            <button className="icon-button" aria-label="Buscar">
              <Search />
            </button>
            <button className="icon-button" aria-label="Notificações">
              <Bell />
            </button>
            <div className="user-badge">G</div>
          </div>
        </header>

        <section className="calendar-card">
          <div className="calendar-toolbar">
            <div className="month-nav">
              <button className="nav-button" type="button" aria-label="Mês anterior" onClick={() => changeMonth(-1)}>
                <ChevronLeft />
              </button>
              <button className="nav-button" type="button" aria-label="Próximo mês" onClick={() => changeMonth(1)}>
                <ChevronRight />
              </button>
            </div>

            <h3>{monthFormatter.format(currentMonth)}</h3>

            <label className="date-selector" aria-label="Selecionar data">
              <span>Ir para</span>
              <input
                type="date"
                value={selectedDate}
                onChange={(event) => {
                  const nextDate = event.target.value
                  if (!nextDate) return

                  setSelectedDate(nextDate)
                  setCurrentMonth(startOfMonth(new Date(`${nextDate}T00:00:00`)))
                }}
              />
            </label>
          </div>

          <div className="calendar-weekdays">
            <span>Dom</span>
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
          </div>

          <div className="calendar-grid">
            {calendarDays.map(({ date, key, isCurrentMonth }) => {
              const tasksForDay = dayTasksMap[key] ?? []
              const visibleTasks = tasksForDay.slice(0, 2)

              return (
                <button
                  key={key}
                  type="button"
                  className={`date-cell ${!isCurrentMonth ? 'muted' : ''} ${selectedDate === key ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedDate(key)
                    if (!isCurrentMonth) setCurrentMonth(startOfMonth(date))
                  }}
                >
                  <span className="date-number">{date.getDate()}</span>

                  {visibleTasks.map((task) => (
                    <span key={task.id} className={`event-pill ${task.color}`}>
                      <span>{task.label}</span>
                      <small>{task.time}</small>
                    </span>
                  ))}

                  {tasksForDay.length > 2 && <span className="more-events">+{tasksForDay.length - 2}</span>}
                </button>
              )
            })}
          </div>
        </section>

        <section className="bottom-panels">
          <div className="tasks-panel">
            <h3>
              Tarefas do dia <span>{selectedTasks.length}</span>
            </h3>

            {selectedTasks.length > 0 ? (
              <ul className="task-list">
                {selectedTasks.map((task) => (
                  <li key={task.id} className="task-item">
                    {editingTaskId === task.id ? (
                      <div className="edit-task-form">
                        <input
                          type="text"
                          value={editTaskLabel}
                          onChange={(event) => setEditTaskLabel(event.target.value)}
                          aria-label="Nome da tarefa"
                        />
                        <input
                          type="time"
                          value={editTaskTime}
                          onChange={(event) => setEditTaskTime(event.target.value)}
                          aria-label="Horário da tarefa"
                        />
                        <button type="button" className="save-edit-button" onClick={saveTaskEdit}>
                          Salvar
                        </button>
                        <button type="button" className="cancel-edit-button" onClick={() => setEditingTaskId(null)}>
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="task-left">
                          <input
                            type="checkbox"
                            checked={task.checked}
                            onChange={() => toggleTask(task.id)}
                          />
                          <span className={task.checked ? 'done' : ''}>{task.label}</span>
                        </div>
                        <div className="task-right">
                          <span>{task.time}</span>
                          <div className="task-actions">
                            <button
                              className="task-menu"
                              type="button"
                              aria-label="Mais opções da tarefa"
                              aria-expanded={openTaskMenuId === task.id}
                              onClick={() => setOpenTaskMenuId((id) => (id === task.id ? null : task.id))}
                            >
                              <Ellipsis />
                            </button>
                            {openTaskMenuId === task.id && (
                              <div className="task-dropdown">
                                <button type="button" onClick={() => startEditingTask(task)}>Editar</button>
                                <button type="button" className="delete-task" onClick={() => deleteTask(task.id)}>Excluir</button>
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-list">Nenhuma tarefa para este dia.</div>
            )}

            {showTaskForm && (
              <div className="task-form">
                <input
                  type="text"
                  value={newTaskLabel}
                  onChange={(event) => setNewTaskLabel(event.target.value)}
                  placeholder="Nome da tarefa"
                />
                <label className="time-field">
                  <span>Hora</span>
                  <input
                    type="time"
                    value={newTaskTime}
                    onChange={(event) => setNewTaskTime(event.target.value)}
                  />
                </label>
                <button type="button" onClick={addTask}>Salvar</button>
              </div>
            )}

            <button className="add-task" type="button" onClick={() => setShowTaskForm((state) => !state)}>
              <Plus />
              Adicionar tarefa
            </button>
          </div>

          <div className="agenda-panel">
            <div className="agenda-header">
              <h3>{agendaHeading}</h3>
              <button className="new-task-button" type="button" onClick={() => setShowTaskForm(true)}>
                <Plus />
                Nova tarefa
              </button>
            </div>

            {selectedTasks.length > 0 ? (
              <div className="agenda-list">
                {selectedTasks.map((task) => (
                  <div key={task.id} className="agenda-item">
                    <span className={`agenda-dot ${task.color}`}></span>
                    <span>{task.label}</span>
                    <strong>{task.time}</strong>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <Bell />
                </div>
                <h4>Nenhuma tarefa agendada</h4>
                <p>Que tal adicionar uma tarefa para manter seu dia produtivo?</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
