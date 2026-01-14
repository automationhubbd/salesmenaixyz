"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Shield,
  Users,
  Settings,
  Database,
  Activity,
  Trash2,
  Lock,
  Unlock,
  RefreshCw,
  Terminal,
  AlertTriangle,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Server,
  HardDrive,
  Cpu,
  BarChart3,
  CreditCard,
  DollarSign
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { createClient } from "@/lib/supabase/client"
import { toast } from "@/components/ui/use-toast"

interface User {
  id: string
  email: string
  name: string
  status: "active" | "suspended" | "banned"
  role: "user" | "admin"
  createdAt: string
  lastLogin: string
}

interface Transaction {
  id: string
  user_email: string
  amount: number
  method: string
  trx_id: string
  sender_number: string
  status: "pending" | "completed" | "failed"
  created_at: string
}

const mockUsers: User[] = [
  {
    id: "1",
    email: "user1@example.com",
    name: "Mohammad Rahman",
    status: "active",
    role: "user",
    createdAt: "2024-01-15",
    lastLogin: "2024-03-20",
  },
]

export function AdminSection() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  // System stats
  const [systemStats] = useState({
    cpu: 45,
    memory: 62,
    storage: 38,
    uptime: "15d 4h 23m",
    totalUsers: 156,
    activeUsers: 89,
    totalMessages: 45678,
    todayMessages: 1234,
  })

  // Settings
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    registrationEnabled: true,
    emailVerification: true,
    autoBackup: true,
    debugMode: false,
  })

  const fetchTransactions = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from('payment_transactions')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) {
      setTransactions(data)
    }
  }

  const handleLogin = async () => {
    setLoading(true)
    setError("")

    try {
      const supabase = createClient()
      // Verify against app_users table
      const { data, error } = await supabase
        .from('app_users')
        .select('*')
        .eq('key', username)
        .eq('pas', password)
        .single()

      if (data) {
        setIsAuthenticated(true)
        // Fetch users
        const { data: balanceData } = await supabase.from('available_balance').select('*')
        if (balanceData) {
          const mappedUsers: User[] = balanceData.map((u: any) => ({
            id: u.id.toString(),
            email: u.gmail || u.uid,
            name: u.gmail?.split('@')[0] || "User",
            status: "active",
            role: "user",
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
          }))
          setUsers(mappedUsers)
        }
        // Fetch transactions
        await fetchTransactions()
      } else {
        setError("Invalid username or password")
      }
    } catch (err) {
      console.error(err)
      setError("Login failed. Please check your connection.")
    }
    
    setLoading(false)
  }

  const handleApproveTransaction = async (txn: Transaction) => {
    setActionLoading(txn.id)
    const supabase = createClient()
    try {
      const { error: updateError } = await supabase
        .from('payment_transactions')
        .update({ status: 'completed' })
        .eq('id', txn.id)
      if (updateError) throw updateError

      const { data: balanceRow } = await supabase
        .from('available_balance')
        .select('id,balance,gmail,uid')
        .eq('gmail', txn.user_email)
        .maybeSingle()

      if (balanceRow && typeof balanceRow.balance === 'number') {
        const { error: balUpdateError } = await supabase
          .from('available_balance')
          .update({ balance: balanceRow.balance + txn.amount })
          .eq('id', balanceRow.id)
        if (balUpdateError) throw balUpdateError
      } else {
        const { error: balInsertError } = await supabase
          .from('available_balance')
          .insert({ gmail: txn.user_email, balance: txn.amount })
        if (balInsertError) throw balInsertError
      }

      toast({ title: "Success", description: "Transaction approved successfully" })
      await fetchTransactions()
    } catch (error) {
      console.error(error)
      toast({ title: "Error", description: "Failed to approve transaction", variant: "destructive" })
    } finally {
      setActionLoading(null)
    }
  }

  const handleRejectTransaction = async (txn: Transaction) => {
    setActionLoading(txn.id)
    const supabase = createClient()
    
    try {
      const { error } = await supabase
        .from('payment_transactions')
        .update({ status: 'failed' })
        .eq('id', txn.id)
      
      if (error) throw error
      
      toast({ title: "Success", description: "Transaction rejected" })
      await fetchTransactions()
    } catch (error) {
      console.error(error)
      toast({ title: "Error", description: "Failed to reject transaction", variant: "destructive" })
    } finally {
      setActionLoading(null)
    }
  }

  const handleUserAction = async (userId: string, action: "suspend" | "activate" | "delete" | "makeAdmin") => {
    setActionLoading(userId)
    // Simulate API call for now as we don't have full admin API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (action === "delete") {
      setUsers((prev) => prev.filter((u) => u.id !== userId))
    } else if (action === "suspend") {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status: "suspended" as const } : u)))
    } else if (action === "activate") {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status: "active" as const } : u)))
    } else if (action === "makeAdmin") {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: "admin" as const } : u)))
    }

    setActionLoading(null)
    setDeleteDialogOpen(false)
    setSelectedUser(null)
  }

  const handleExit = () => {
    setIsAuthenticated(false)
    setPassword("")
    setUsername("")
    router.push("/dashboard")
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <Card className="glass-card border-none w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-red-500" />
            </div>
            <CardTitle className="text-2xl font-[var(--font-heading)]">Admin Access Required</CardTitle>
            <CardDescription>Enter your credentials to access the control panel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Username (Key)</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter admin username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 rounded-xl bg-secondary/50"
                    onKeyDown={(e) => e.key === "Enter" && document.getElementById("admin-password")?.focus()}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 rounded-xl bg-secondary/50"
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 rounded-xl bg-transparent"
                onClick={() => router.push("/dashboard")}
              >
                Cancel
              </Button>
              <Button
                onClick={handleLogin}
                disabled={loading}
                className="flex-1 rounded-xl bg-red-500 hover:bg-red-600"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Access Panel"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }


  // Admin Panel
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
            <Shield className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">Admin Control</h1>
            <p className="text-muted-foreground">System administration and user management</p>
          </div>
        </div>
        <Button variant="destructive" onClick={handleExit} className="rounded-xl">
          Exit Admin Panel
        </Button>
      </div>

      {/* System Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">CPU Usage</p>
                <p className="text-xl font-bold text-foreground">{systemStats.cpu}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Server className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Memory</p>
                <p className="text-xl font-bold text-foreground">{systemStats.memory}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <HardDrive className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Storage</p>
                <p className="text-xl font-bold text-foreground">{systemStats.storage}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Uptime</p>
                <p className="text-xl font-bold text-foreground">{systemStats.uptime}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="payments" className="space-y-6">
        <TabsList className="glass-card border-none p-1 flex-wrap">
          <TabsTrigger
            value="payments"
            className="rounded-lg data-[state=active]:bg-red-500 data-[state=active]:text-white"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Payments
          </TabsTrigger>
          <TabsTrigger
            value="users"
            className="rounded-lg data-[state=active]:bg-red-500 data-[state=active]:text-white"
          >
            <Users className="w-4 h-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger
            value="system"
            className="rounded-lg data-[state=active]:bg-red-500 data-[state=active]:text-white"
          >
            <Settings className="w-4 h-4 mr-2" />
            System
          </TabsTrigger>
        </TabsList>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Payment Requests</CardTitle>
                  <CardDescription>Manage incoming payment requests</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={fetchTransactions} className="h-8">
                  <RefreshCw className="w-3.5 h-3.5 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No payment requests found
                  </div>
                ) : (
                  transactions.map((txn) => (
                    <div
                      key={txn.id}
                      className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-bold">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">User</p>
                          <p className="text-sm font-medium truncate" title={txn.user_email}>{txn.user_email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Amount & Method</p>
                          <p className="text-sm font-medium">{txn.amount} BDT ({txn.method})</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Trx ID / Sender</p>
                          <p className="text-sm font-medium truncate">{txn.trx_id}</p>
                          <p className="text-xs text-muted-foreground">{txn.sender_number}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <Badge 
                            variant="outline" 
                            className={
                              txn.status === 'completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                              txn.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                              'bg-red-500/10 text-red-500 border-red-500/20'
                            }
                          >
                            {txn.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end">
                        {txn.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              className="bg-green-500 hover:bg-green-600 text-white"
                              onClick={() => handleApproveTransaction(txn)}
                              disabled={!!actionLoading}
                            >
                              {actionLoading === txn.id ? <Loader2 className="w-4 h-4 animate-spin" /> : "Accept"}
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleRejectTransaction(txn)}
                              disabled={!!actionLoading}
                            >
                              {actionLoading === txn.id ? <Loader2 className="w-4 h-4 animate-spin" /> : "Reject"}
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage all registered users</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-500/10 text-green-500">
                    {users.filter((u) => u.status === "active").length} Active
                  </Badge>
                  <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500">
                    {users.filter((u) => u.status === "suspended").length} Suspended
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground">{user.name}</h4>
                        {user.role === "admin" && (
                          <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Admin</Badge>
                        )}
                        <Badge
                          variant="outline"
                          className={
                            user.status === "active"
                              ? "bg-green-500/10 text-green-500 border-green-500/20"
                              : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                          }
                        >
                          {user.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="hidden sm:block text-right text-sm text-muted-foreground">
                      <p>Last login: {user.lastLogin}</p>
                    </div>
                    <div className="flex gap-2">
                      {user.status === "active" ? (
                        <Button
                          size="icon"
                          variant="outline"
                          className="rounded-xl bg-transparent"
                          onClick={() => handleUserAction(user.id, "suspend")}
                          disabled={actionLoading === user.id}
                        >
                          {actionLoading === user.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </Button>
                      ) : (
                        <Button
                          size="icon"
                          variant="outline"
                          className="rounded-xl bg-transparent"
                          onClick={() => handleUserAction(user.id, "activate")}
                          disabled={actionLoading === user.id}
                        >
                          {actionLoading === user.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Unlock className="w-4 h-4" />
                          )}
                        </Button>
                      )}
                      <Button
                        size="icon"
                        variant="destructive"
                        className="rounded-xl"
                        onClick={() => {
                          setSelectedUser(user)
                          setDeleteDialogOpen(true)
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
              <CardDescription>Configure system-wide settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
                <div>
                  <Label className="text-foreground font-medium">Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">Disable access for non-admin users</p>
                </div>
                <Switch
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, maintenanceMode: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
                <div>
                  <Label className="text-foreground font-medium">User Registration</Label>
                  <p className="text-sm text-muted-foreground">Allow new user registration</p>
                </div>
                <Switch
                  checked={settings.registrationEnabled}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, registrationEnabled: checked }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the user account and remove their data from our
              servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-500 hover:bg-red-600"
              onClick={() => selectedUser && handleUserAction(selectedUser.id, "delete")}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
