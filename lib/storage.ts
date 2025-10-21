export interface KBArticle {
  id: string
  title: string
  category: string
  content: string
  steps: string[]
  createdAt: string
  updatedAt: string
  views: number
}

export interface Ticket {
  id: string
  title: string
  description: string
  category: string
  status: "open" | "in-progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high"
  email: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  password: string
  role: "admin" | "user"
  createdAt: string
}

const KB_STORAGE_KEY = "helpdesk_kb_articles"
const TICKETS_STORAGE_KEY = "helpdesk_tickets"
const USERS_STORAGE_KEY = "helpdesk_users"
const AUTH_TOKEN_KEY = "helpdesk_auth_token"

// Sample KB articles
const SAMPLE_ARTICLES: KBArticle[] = [
  {
    id: "1",
    title: "How to Connect to the VPN",
    category: "Network",
    content: "Step-by-step guide to connect to our corporate VPN",
    steps: [
      "Download the VPN client from the company portal",
      "Install the application on your device",
      "Open the VPN client and enter your credentials",
      "Select the appropriate server location",
      "Click Connect and wait for the connection to establish",
      "Verify your connection by visiting the internal portal",
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 245,
  },
  {
    id: "2",
    title: "How to Clear Browser Cache for Troubleshooting",
    category: "Browser",
    content: "Clear your browser cache to resolve loading issues",
    steps: [
      "Open your browser settings or preferences",
      "Navigate to Privacy or History section",
      'Select "Clear browsing data" or "Clear cache"',
      'Choose the time range (select "All time" for complete clear)',
      "Check the boxes for Cookies, Cache, and Browsing history",
      "Click Clear or Delete and restart your browser",
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 512,
  },
  {
    id: "3",
    title: "Printer Setup Guide",
    category: "Hardware",
    content: "Complete guide to set up network printers",
    steps: [
      "Ensure your printer is connected to the network",
      "Go to Settings > Devices > Printers & Scanners",
      'Click "Add a printer or scanner"',
      "Wait for the system to search for available printers",
      "Select your printer from the list",
      "Click Add device and follow any additional prompts",
      "Print a test page to verify the setup",
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 189,
  },
  {
    id: "4",
    title: "Password Reset Instructions",
    category: "Account",
    content: "How to reset your account password",
    steps: [
      'Visit the login page and click "Forgot Password"',
      "Enter your email address associated with your account",
      "Check your email for a password reset link",
      "Click the link (valid for 24 hours)",
      "Enter your new password (minimum 8 characters)",
      "Confirm your new password",
      "Log in with your new credentials",
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 678,
  },
  {
    id: "5",
    title: "Two-Factor Authentication Setup",
    category: "Security",
    content: "Enable two-factor authentication for enhanced security",
    steps: [
      "Log in to your account",
      "Go to Settings > Security",
      'Click "Enable Two-Factor Authentication"',
      "Choose your preferred method (SMS or authenticator app)",
      "Follow the verification process",
      "Save your backup codes in a secure location",
      "Confirm setup is complete",
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 423,
  },
]

// Default admin user
const DEFAULT_ADMIN: User = {
  id: "admin-1",
  email: "admin@helpdesk.com",
  password: "admin123", // In production, this would be hashed
  role: "admin",
  createdAt: new Date().toISOString(),
}

export function initializeStorage() {
  if (typeof window === "undefined") return

  if (!localStorage.getItem(KB_STORAGE_KEY)) {
    localStorage.setItem(KB_STORAGE_KEY, JSON.stringify(SAMPLE_ARTICLES))
  }

  if (!localStorage.getItem(TICKETS_STORAGE_KEY)) {
    localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify([]))
  }

  if (!localStorage.getItem(USERS_STORAGE_KEY)) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([DEFAULT_ADMIN]))
  }
}

export function getArticles(): KBArticle[] {
  if (typeof window === "undefined") return SAMPLE_ARTICLES
  const data = localStorage.getItem(KB_STORAGE_KEY)
  return data ? JSON.parse(data) : SAMPLE_ARTICLES
}

export function getArticleById(id: string): KBArticle | undefined {
  return getArticles().find((article) => article.id === id)
}

export function saveArticle(article: KBArticle) {
  const articles = getArticles()
  const index = articles.findIndex((a) => a.id === article.id)

  if (index >= 0) {
    articles[index] = { ...article, updatedAt: new Date().toISOString() }
  } else {
    articles.push({ ...article, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
  }

  localStorage.setItem(KB_STORAGE_KEY, JSON.stringify(articles))
  return article
}

export function deleteArticle(id: string) {
  const articles = getArticles().filter((a) => a.id !== id)
  localStorage.setItem(KB_STORAGE_KEY, JSON.stringify(articles))
}

export function getTickets(): Ticket[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(TICKETS_STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function getTicketById(id: string): Ticket | undefined {
  return getTickets().find((ticket) => ticket.id === id)
}

export function saveTicket(ticket: Ticket) {
  const tickets = getTickets()
  const index = tickets.findIndex((t) => t.id === ticket.id)

  if (index >= 0) {
    tickets[index] = { ...ticket, updatedAt: new Date().toISOString() }
  } else {
    tickets.push({ ...ticket, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
  }

  localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets))
  return ticket
}

export function deleteTicket(id: string) {
  const tickets = getTickets().filter((t) => t.id !== id)
  localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets))
}

export function getCategories(): string[] {
  const articles = getArticles()
  return [...new Set(articles.map((a) => a.category))]
}

export function getUsers(): User[] {
  if (typeof window === "undefined") return [DEFAULT_ADMIN]
  const data = localStorage.getItem(USERS_STORAGE_KEY)
  return data ? JSON.parse(data) : [DEFAULT_ADMIN]
}

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find((u) => u.email === email)
}

export function loginUser(email: string, password: string): User | null {
  const user = getUserByEmail(email)
  if (user && user.password === password) {
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_TOKEN_KEY, JSON.stringify({ userId: user.id, email: user.email, role: user.role }))
    }
    return user
  }
  return null
}

export function registerUser(email: string, password: string): User | null {
  const existingUser = getUserByEmail(email)
  if (existingUser) return null

  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    password,
    role: "user",
    createdAt: new Date().toISOString(),
  }

  const users = getUsers()
  users.push(newUser)
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))

  if (typeof window !== "undefined") {
    localStorage.setItem(
      AUTH_TOKEN_KEY,
      JSON.stringify({ userId: newUser.id, email: newUser.email, role: newUser.role }),
    )
  }

  return newUser
}

export function getCurrentUser(): (User & { role: string }) | null {
  if (typeof window === "undefined") return null
  const token = localStorage.getItem(AUTH_TOKEN_KEY)
  if (!token) return null

  try {
    const parsed = JSON.parse(token)
    const user = getUserByEmail(parsed.email)
    return user || null
  } catch {
    return null
  }
}

export function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_TOKEN_KEY)
  }
}
