import { useMemo, useState } from 'react'

const seedAgents = [
  {
    id: 'lead',
    name: 'Lead Coordinator',
    role: 'Breaks the brief into trackable tasks and assigns ownership.',
    model: 'Gemini 2.5 Pro',
    approvalRequired: false,
  },
  {
    id: 'research',
    name: 'Research Agent',
    role: 'Collects facts, constraints, and useful references.',
    model: 'Gemini 2.5 Flash',
    approvalRequired: false,
  },
  {
    id: 'writer',
    name: 'Writer Agent',
    role: 'Drafts the output or artifact requested in the brief.',
    model: 'Gemini 2.5 Pro',
    approvalRequired: true,
  },
]

const starterTasks = [
  {
    id: 1,
    title: 'Analyze the brief',
    agentId: 'lead',
    status: 'done',
    notes: 'Identify goals, audience, and output format.',
  },
  {
    id: 2,
    title: 'Research supporting details',
    agentId: 'research',
    status: 'in_progress',
    notes: 'Collect references and summarize findings.',
  },
  {
    id: 3,
    title: 'Draft final response',
    agentId: 'writer',
    status: 'review',
    notes: 'Prepare a first-pass answer for human approval.',
  },
]

const statusClasses = {
  scheduled: 'secondary',
  in_progress: 'primary',
  review: 'warning',
  done: 'success',
}

function App() {
  const [brief, setBrief] = useState(
    'Create a short executive summary of how a multi-agent team would prepare a customer proposal.'
  )
  const [agents] = useState(seedAgents)
  const [tasks, setTasks] = useState(starterTasks)
  const [logs, setLogs] = useState([
    'Lead Coordinator accepted the project brief.',
    'Research Agent started gathering context.',
    'Writer Agent is waiting for review feedback.',
  ])
  const [selectedAgentId, setSelectedAgentId] = useState(seedAgents[0].id)

  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === selectedAgentId),
    [agents, selectedAgentId]
  )

  const addLog = (message) => {
    setLogs((current) => [message, ...current].slice(0, 8))
  }

  const assignTask = () => {
    const nextId = Math.max(...tasks.map((task) => task.id)) + 1
    const agent = selectedAgent ?? agents[0]
    const newTask = {
      id: nextId,
      title: `New task ${nextId}`,
      agentId: agent.id,
      status: 'scheduled',
      notes: `Spawned from the latest project brief for ${agent.name}.`,
    }
    setTasks((current) => [...current, newTask])
    addLog(`${agent.name} received task ${nextId}.`)
  }

  const advanceTask = (taskId) => {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task

        const flow = {
          scheduled: 'in_progress',
          in_progress: 'review',
          review: 'done',
          done: 'done',
        }

        const nextStatus = flow[task.status]
        const agent = agents.find((item) => item.id === task.agentId)
        addLog(`${agent?.name ?? 'Agent'} moved "${task.title}" to ${nextStatus}.`)
        return { ...task, status: nextStatus }
      })
    )
  }

  const approveReviewTasks = () => {
    let approvedCount = 0
    setTasks((current) =>
      current.map((task) => {
        if (task.status === 'review') {
          approvedCount += 1
          return { ...task, status: 'done' }
        }
        return task
      })
    )
    addLog(
      approvedCount > 0
        ? `Human reviewer approved ${approvedCount} task(s).`
        : 'No tasks were waiting for approval.'
    )
  }

  const resetBoard = () => {
    setTasks(starterTasks)
    setLogs([
      'Workflow reset to starter state.',
      'Research Agent started gathering context.',
      'Writer Agent is waiting for review feedback.',
    ])
  }

  const groupedTasks = {
    scheduled: tasks.filter((task) => task.status === 'scheduled'),
    in_progress: tasks.filter((task) => task.status === 'in_progress'),
    review: tasks.filter((task) => task.status === 'review'),
    done: tasks.filter((task) => task.status === 'done'),
  }

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container-fluid px-4">
          <span className="navbar-brand mb-0 h1">Delegation Bootstrap Demo</span>
          <span className="badge text-bg-info">Companion demo for the-delegation concepts</span>
        </div>
      </nav>

      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h2 className="h4">Project Brief</h2>
                <p className="text-secondary mb-3">
                  Use this small app to simulate how a lead agent, specialist agent, and writer agent can coordinate work.
                </p>
                <textarea
                  className="form-control mb-3"
                  rows="4"
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                />
                <div className="d-flex flex-wrap gap-2">
                  <button className="btn btn-primary" onClick={assignTask}>
                    Assign task to selected agent
                  </button>
                  <button className="btn btn-warning" onClick={approveReviewTasks}>
                    Approve review tasks
                  </button>
                  <button className="btn btn-outline-secondary" onClick={resetBoard}>
                    Reset demo
                  </button>
                </div>
              </div>
            </div>

            <div className="row g-3 mb-4">
              {agents.map((agent) => (
                <div className="col-md-4" key={agent.id}>
                  <div
                    className={`card h-100 border-2 shadow-sm ${selectedAgentId === agent.id ? 'border-primary' : 'border-light'}`}
                  >
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h3 className="h6 mb-0">{agent.name}</h3>
                        {agent.approvalRequired && <span className="badge text-bg-warning">HITL</span>}
                      </div>
                      <p className="small text-secondary">{agent.role}</p>
                      <p className="small mb-2"><strong>Model:</strong> {agent.model}</p>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => setSelectedAgentId(agent.id)}
                      >
                        Select agent
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h2 className="h4 mb-0">Task Board</h2>
                  <span className="text-secondary small">Simple kanban inspired by agent workflows</span>
                </div>
                <div className="row g-3">
                  {Object.entries(groupedTasks).map(([status, items]) => (
                    <div className="col-md-6 col-xl-3" key={status}>
                      <div className="kanban-column rounded-3 p-3 h-100 bg-body-tertiary border">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h3 className="h6 text-capitalize mb-0">{status.replace('_', ' ')}</h3>
                          <span className={`badge text-bg-${statusClasses[status]}`}>{items.length}</span>
                        </div>
                        <div className="d-grid gap-2">
                          {items.length === 0 && <div className="small text-secondary">No tasks</div>}
                          {items.map((task) => {
                            const agent = agents.find((item) => item.id === task.agentId)
                            return (
                              <div key={task.id} className="card border-0 shadow-sm">
                                <div className="card-body p-3">
                                  <div className="fw-semibold mb-1">{task.title}</div>
                                  <div className="small text-secondary mb-2">Owner: {agent?.name}</div>
                                  <div className="small mb-3">{task.notes}</div>
                                  <button
                                    className="btn btn-sm btn-outline-dark"
                                    onClick={() => advanceTask(task.id)}
                                    disabled={task.status === 'done'}
                                  >
                                    Advance task
                                  </button>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h2 className="h5">Selected Agent</h2>
                {selectedAgent && (
                  <>
                    <div className="fw-semibold">{selectedAgent.name}</div>
                    <p className="small text-secondary mt-2 mb-2">{selectedAgent.role}</p>
                    <ul className="small mb-0">
                      <li>Model: {selectedAgent.model}</li>
                      <li>Approval required: {selectedAgent.approvalRequired ? 'Yes' : 'No'}</li>
                      <li>Current brief length: {brief.trim().length} chars</li>
                    </ul>
                  </>
                )}
              </div>
            </div>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h2 className="h5">How this maps to the-delegation</h2>
                <ul className="small mb-0">
                  <li>Agents stand in for a configurable multi-agent team.</li>
                  <li>Task board mirrors scheduled, active, review, and completed work.</li>
                  <li>Approval flow demonstrates human-in-the-loop checkpoints.</li>
                  <li>Logs represent transparent agent actions for easier debugging.</li>
                </ul>
              </div>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h2 className="h5">Recent Actions</h2>
                <div className="list-group list-group-flush">
                  {logs.map((log, index) => (
                    <div key={`${log}-${index}`} className="list-group-item px-0 small bg-transparent">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
