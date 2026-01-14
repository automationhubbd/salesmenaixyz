"use client"

import { useState } from "react"
import { MessageCircle, Instagram, Facebook, CheckCircle, XCircle, Settings, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const integrations = [
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    description: "Connect your WhatsApp Business account to receive and send messages",
    icon: MessageCircle,
    color: "bg-green-500",
    connected: false,
  },
  {
    id: "messenger",
    name: "Facebook Messenger",
    description: "Integrate with Facebook Messenger for customer support",
    icon: Facebook,
    color: "bg-blue-500",
    connected: false,
  },
  {
    id: "instagram",
    name: "Instagram DM",
    description: "Handle Instagram Direct Messages automatically",
    icon: Instagram,
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
    connected: false,
  },
]

export function IntegrationSection() {
  const [connectedAccounts, setConnectedAccounts] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState<string | null>(null)
  const [configOpen, setConfigOpen] = useState<string | null>(null)

  const handleConnect = async (integrationId: string) => {
    setLoading(integrationId)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setConnectedAccounts((prev) => ({ ...prev, [integrationId]: true }))
    setLoading(null)
  }

  const handleDisconnect = async (integrationId: string) => {
    setLoading(integrationId)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setConnectedAccounts((prev) => ({ ...prev, [integrationId]: false }))
    setLoading(null)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">Integration</h1>
        <p className="text-muted-foreground mt-1">Connect your social media accounts to start automating</p>
      </div>

      <div className="grid gap-6">
        {integrations.map((integration) => {
          const isConnected = connectedAccounts[integration.id]
          const isLoading = loading === integration.id

          return (
            <Card key={integration.id} className="glass-card border-none">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Integration Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-14 h-14 rounded-2xl ${integration.color} flex items-center justify-center`}>
                      <integration.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        {integration.name}
                        {isConnected && <CheckCircle className="w-5 h-5 text-green-500" />}
                      </h3>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex items-center gap-3">
                    {isConnected ? (
                      <>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-500 text-sm font-medium">
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          Connected
                        </div>
                        <Dialog
                          open={configOpen === integration.id}
                          onOpenChange={(open) => setConfigOpen(open ? integration.id : null)}
                        >
                          <DialogTrigger asChild>
                            <Button variant="outline" size="icon" className="rounded-xl bg-transparent">
                              <Settings className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="glass-card border-border">
                            <DialogHeader>
                              <DialogTitle>{integration.name} Settings</DialogTitle>
                              <DialogDescription>Configure your {integration.name} integration</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6 py-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-foreground">Auto-reply enabled</Label>
                                  <p className="text-sm text-muted-foreground">Automatically respond to messages</p>
                                </div>
                                <Switch defaultChecked />
                              </div>
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-foreground">Notifications</Label>
                                  <p className="text-sm text-muted-foreground">Get notified for new messages</p>
                                </div>
                                <Switch defaultChecked />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-foreground">Welcome Message</Label>
                                <Input
                                  placeholder="Hello! How can I help you today?"
                                  className="rounded-xl bg-secondary/50"
                                />
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="rounded-xl"
                          onClick={() => handleDisconnect(integration.id)}
                          disabled={isLoading}
                        >
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Disconnect"}
                        </Button>
                      </>
                    ) : (
                      <Button
                        className="rounded-xl bg-primary hover:bg-primary/90"
                        onClick={() => handleConnect(integration.id)}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Connecting...
                          </>
                        ) : (
                          "Connect"
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Connected Accounts Summary */}
      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle className="text-lg">Connection Status</CardTitle>
          <CardDescription>Overview of your connected accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            {integrations.map((integration) => {
              const isConnected = connectedAccounts[integration.id]
              return (
                <div
                  key={integration.id}
                  className={`flex items-center gap-3 p-4 rounded-xl ${
                    isConnected ? "bg-green-500/10" : "bg-secondary/50"
                  }`}
                >
                  {isConnected ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-muted-foreground" />
                  )}
                  <span className={`text-sm font-medium ${isConnected ? "text-green-500" : "text-muted-foreground"}`}>
                    {integration.name}
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
