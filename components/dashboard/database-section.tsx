"use client"

import { useState, useEffect } from "react"
import { Database, Server, HardDrive, CheckCircle, AlertCircle, RefreshCw, Loader2, Plus, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"

type DBType = "postgresql" | "mysql" | "mongodb"

interface DatabaseConnection {
  id: string
  name: string
  type: DBType
  host: string
  status: "connected" | "disconnected" | "error"
  lastSync: string
}

const initialConnections: DatabaseConnection[] = [
  {
    id: "1",
    name: "Main Database",
    type: "postgresql",
    host: "localhost:5432",
    status: "connected",
    lastSync: "2 min ago",
  },
]

export function DatabaseSection() {
  const [connections, setConnections] = useState<DatabaseConnection[]>(initialConnections)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [loading, setLoading] = useState<string | null>(null)
  type NewConnection = {
    name: string
    type: DBType
    host: string
    port: string
    database: string
    username: string
    password: string
  }
  const [newConnection, setNewConnection] = useState<NewConnection>({
    name: "",
    type: "postgresql",
    host: "",
    port: "",
    database: "",
    username: "",
    password: "",
  })
  const [platform, setPlatform] = useState<string>("messenger")
  const [messengerConfig, setMessengerConfig] = useState({
    page_id: "",
    page_access_token: "",
    secret_key: "",
    api_key: "",
    chat_model: "",
  })
  const [wppConfig, setWppConfig] = useState({
    session: "",
    provider: "",
    chatmodel: "",
    api_key: "",
  })

  useEffect(() => {
    if (typeof window === "undefined") return
    const stored = localStorage.getItem("active_platform")
    if (stored) setPlatform(stored)
  }, [])

  const handleTestConnection = async (id: string) => {
    setLoading(id)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setConnections((prev) => prev.map((conn) => (conn.id === id ? { ...conn, status: "connected" as const } : conn)))
    setLoading(null)
  }

  const handleAddConnection = async () => {
    setLoading("add")
    await new Promise((resolve) => setTimeout(resolve, 1500))
    const connection: DatabaseConnection = {
      id: Date.now().toString(),
      name: newConnection.name,
      type: newConnection.type,
      host: `${newConnection.host}:${newConnection.port}`,
      status: "connected",
      lastSync: "Just now",
    }
    setConnections((prev) => [...prev, connection])
    setIsAddDialogOpen(false)
    setNewConnection({
      name: "",
      type: "postgresql",
      host: "",
      port: "",
      database: "",
      username: "",
      password: "",
    })
    setLoading(null)
  }

  const handleDeleteConnection = (id: string) => {
    setConnections((prev) => prev.filter((conn) => conn.id !== id))
  }

  const getDatabaseIcon = (type: string) => {
    switch (type) {
      case "postgresql":
        return <Database className="w-6 h-6" />
      case "mysql":
        return <Server className="w-6 h-6" />
      case "mongodb":
        return <HardDrive className="w-6 h-6" />
      default:
        return <Database className="w-6 h-6" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "text-green-500 bg-green-500/10"
      case "disconnected":
        return "text-yellow-500 bg-yellow-500/10"
      case "error":
        return "text-red-500 bg-red-500/10"
      default:
        return "text-muted-foreground bg-secondary"
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">
            Database Connect
          </h1>
          <p className="text-muted-foreground mt-1">Manage your database connections</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Active Platform:</span>
          <span className="px-3 py-1 rounded-lg bg-secondary/50 text-foreground text-sm capitalize">{platform}</span>
        </div>
      </div>

      {platform === "messenger" && (
        <Card className="glass-card border-none">
          <CardContent className="p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Page ID</Label>
                <Input
                  value={messengerConfig.page_id}
                  onChange={(e) => setMessengerConfig((p) => ({ ...p, page_id: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Page Access Token</Label>
                <Input
                  value={messengerConfig.page_access_token}
                  onChange={(e) => setMessengerConfig((p) => ({ ...p, page_access_token: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>App Secret</Label>
                <Input
                  value={messengerConfig.secret_key}
                  onChange={(e) => setMessengerConfig((p) => ({ ...p, secret_key: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>API Key</Label>
                <Input
                  value={messengerConfig.api_key}
                  onChange={(e) => setMessengerConfig((p) => ({ ...p, api_key: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Chat Model</Label>
                <Input
                  value={messengerConfig.chat_model}
                  onChange={(e) => setMessengerConfig((p) => ({ ...p, chat_model: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={async () => {
                  const supabase = createClient()
                  await supabase
                    .from("page_access_token_message")
                    .upsert(
                      {
                        page_id: messengerConfig.page_id,
                        page_access_token: messengerConfig.page_access_token,
                        secret_key: messengerConfig.secret_key,
                        api_key: messengerConfig.api_key,
                        chat_model: messengerConfig.chat_model,
                      },
                      { onConflict: "page_id" }
                    )
                }}
                className="rounded-xl bg-primary hover:bg-primary/90"
              >
                Save Messenger Config
              </Button>
              <Button
                variant="outline"
                className="rounded-xl bg-transparent"
                onClick={async () => {
                  const supabase = createClient()
                  const { data } = await supabase
                    .from("page_access_token_message")
                    .select("*")
                    .eq("page_id", messengerConfig.page_id)
                    .single()
                  if (data) {
                    setMessengerConfig({
                      page_id: data.page_id || "",
                      page_access_token: data.page_access_token || "",
                      secret_key: data.secret_key || "",
                      api_key: data.api_key || "",
                      chat_model: data.chat_model || "",
                    })
                  }
                }}
              >
                Load
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {platform === "wpp" && (
        <Card className="glass-card border-none">
          <CardContent className="p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Session</Label>
                <Input
                  value={wppConfig.session}
                  onChange={(e) => setWppConfig((p) => ({ ...p, session: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Provider</Label>
                <Input
                  value={wppConfig.provider}
                  onChange={(e) => setWppConfig((p) => ({ ...p, provider: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Chat Model</Label>
                <Input
                  value={wppConfig.chatmodel}
                  onChange={(e) => setWppConfig((p) => ({ ...p, chatmodel: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>API Key</Label>
                <Input
                  value={wppConfig.api_key}
                  onChange={(e) => setWppConfig((p) => ({ ...p, api_key: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={async () => {
                  const supabase = createClient()
                  await supabase
                    .from("wp_message_database")
                    .upsert(
                      {
                        id: wppConfig.session ? undefined : undefined,
                        session: wppConfig.session,
                        provider: wppConfig.provider,
                        chatmodel: wppConfig.chatmodel,
                        api_key: wppConfig.api_key,
                      } as any
                    )
                }}
                className="rounded-xl bg-primary hover:bg-primary/90"
              >
                Save WhatsApp Config
              </Button>
              <Button
                variant="outline"
                className="rounded-xl bg-transparent"
                onClick={async () => {
                  const supabase = createClient()
                  const { data } = await supabase
                    .from("wp_message_database")
                    .select("*")
                    .eq("session", wppConfig.session)
                    .maybeSingle()
                  if (data) {
                    setWppConfig({
                      session: data.session || "",
                      provider: data.provider || "",
                      chatmodel: data.chatmodel || "",
                      api_key: data.api_key || "",
                    })
                  }
                }}
              >
                Load
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Connection
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-border max-w-md">
            <DialogHeader>
              <DialogTitle>Add Database Connection</DialogTitle>
              <DialogDescription>Enter your database connection details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Connection Name</Label>
                <Input
                  placeholder="My Database"
                  value={newConnection.name}
                  onChange={(e) => setNewConnection((prev) => ({ ...prev, name: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Database Type</Label>
                <Select
                  value={newConnection.type}
                  onValueChange={(value) => setNewConnection((prev) => ({ ...prev, type: value as DBType }))}
                >
                  <SelectTrigger className="rounded-xl bg-secondary/50">
                    <SelectValue placeholder="Select database type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="postgresql">PostgreSQL</SelectItem>
                    <SelectItem value="mysql">MySQL</SelectItem>
                    <SelectItem value="mongodb">MongoDB</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Host</Label>
                  <Input
                    placeholder="localhost"
                    value={newConnection.host}
                    onChange={(e) => setNewConnection((prev) => ({ ...prev, host: e.target.value }))}
                    className="rounded-xl bg-secondary/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Port</Label>
                  <Input
                    placeholder="5432"
                    value={newConnection.port}
                    onChange={(e) => setNewConnection((prev) => ({ ...prev, port: e.target.value }))}
                    className="rounded-xl bg-secondary/50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Database Name</Label>
                <Input
                  placeholder="mydb"
                  value={newConnection.database}
                  onChange={(e) => setNewConnection((prev) => ({ ...prev, database: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Username</Label>
                <Input
                  placeholder="postgres"
                  value={newConnection.username}
                  onChange={(e) => setNewConnection((prev) => ({ ...prev, username: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={newConnection.password}
                  onChange={(e) => setNewConnection((prev) => ({ ...prev, password: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="rounded-xl bg-transparent">
                Cancel
              </Button>
              <Button
                onClick={handleAddConnection}
                disabled={loading === "add"}
                className="rounded-xl bg-primary hover:bg-primary/90"
              >
                {loading === "add" ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  "Add Connection"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      {/* Connections List */}
      <div className="grid gap-6">
        {connections.map((connection) => (
          <Card key={connection.id} className="glass-card border-none">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    {getDatabaseIcon(connection.type)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{connection.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {connection.type.toUpperCase()} - {connection.host}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${getStatusColor(connection.status)}`}
                  >
                    {connection.status === "connected" ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <AlertCircle className="w-4 h-4" />
                    )}
                    {connection.status.charAt(0).toUpperCase() + connection.status.slice(1)}
                  </div>
                  <span className="text-sm text-muted-foreground">Last sync: {connection.lastSync}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl bg-transparent"
                    onClick={() => handleTestConnection(connection.id)}
                    disabled={loading === connection.id}
                  >
                    {loading === connection.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    className="rounded-xl"
                    onClick={() => handleDeleteConnection(connection.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {connections.length === 0 && (
        <Card className="glass-card border-none">
          <CardContent className="p-12 text-center">
            <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Connections</h3>
            <p className="text-muted-foreground mb-6">Add your first database connection to get started</p>
            <Button onClick={() => setIsAddDialogOpen(true)} className="rounded-xl bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Connection
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
