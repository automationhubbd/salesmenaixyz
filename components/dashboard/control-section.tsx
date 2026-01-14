"use client"

import { useEffect, useState } from "react"
import { Settings, MessageSquare, Bell, Shield, Zap, Save, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase/client"
import { toast } from "@/components/ui/use-toast"

export function ControlSection() {
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({
    autoReply: true,
    welcomeMessage: "Hello! Welcome to our store. How can I help you today?",
    awayMessage: "Thanks for your message! We'll get back to you as soon as possible.",
    responseDelay: [2],
    notifications: true,
    soundAlerts: true,
    emailAlerts: false,
    maxConversations: 50,
    autoClose: true,
    autoCloseTime: 24,
  })
  const [platform, setPlatform] = useState<"messenger" | "wpp" | "instagram">("messenger")
  const [loadingSettings, setLoadingSettings] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const stored = localStorage.getItem("active_platform")
    if (stored === "messenger" || stored === "wpp" || stored === "instagram") {
      setPlatform(stored)
    }
  }, [])

  useEffect(() => {
    const loadSettings = async () => {
      const supabase = createClient()
      const { data: auth } = await supabase.auth.getUser()
      const uid = auth?.user?.id || null
      const gmail = auth?.user?.email || null
      setUserId(uid)
      setUserEmail(gmail)
      const table =
        platform === "messenger"
          ? "fb_chatbot_settings"
          : platform === "wpp"
          ? "wp_chatbot_settings"
          : null
      if (!table) return
      setLoadingSettings(true)
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .or(`uid.eq.${uid},gmail.eq.${gmail}`)
        .limit(1)
        .single()
      if (error) {
        toast({ title: "Settings load failed", variant: "destructive" })
      } else if (data?.settings) {
        setSettings((prev) => ({ ...prev, ...data.settings }))
      }
      setLoadingSettings(false)
    }
    loadSettings()
  }, [platform])

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    const table =
      platform === "messenger"
        ? "fb_chatbot_settings"
        : platform === "wpp"
        ? "wp_chatbot_settings"
        : null
    if (!table) {
      setSaving(false)
      return
    }
    const payload = {
      uid: userId,
      gmail: userEmail,
      settings,
      updated_at: new Date().toISOString(),
    }
    const { error } = await supabase.from(table).upsert(payload, { onConflict: "uid" })
    if (error) {
      toast({ title: "Settings save failed", variant: "destructive" })
    } else {
      toast({ title: "Settings saved" })
    }
    setSaving(false)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">Control Page</h1>
          <p className="text-muted-foreground mt-1">Configure your chatbot behavior and settings</p>
        </div>
        <Button onClick={handleSave} disabled={saving} className="rounded-xl bg-primary hover:bg-primary/90">
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      <Tabs defaultValue="messages" className="space-y-6">
        <TabsList className="glass-card border-none p-1 h-auto flex-wrap">
          <TabsTrigger
            value="messages"
            className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Messages
          </TabsTrigger>
          <TabsTrigger
            value="behavior"
            className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Zap className="w-4 h-4 mr-2" />
            Behavior
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger
            value="advanced"
            className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Settings className="w-4 h-4 mr-2" />
            Advanced
          </TabsTrigger>
        </TabsList>

        <TabsContent value="messages" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                Auto-Reply Messages
              </CardTitle>
              <CardDescription>Configure automatic response messages</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Enable Auto-Reply</Label>
                  <p className="text-sm text-muted-foreground">Automatically respond to incoming messages</p>
                </div>
                <Switch
                  checked={settings.autoReply}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoReply: checked }))}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Welcome Message</Label>
                <Textarea
                  value={settings.welcomeMessage}
                  onChange={(e) => setSettings((prev) => ({ ...prev, welcomeMessage: e.target.value }))}
                  placeholder="Enter your welcome message..."
                  className="min-h-[100px] rounded-xl bg-secondary/50"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Away Message</Label>
                <Textarea
                  value={settings.awayMessage}
                  onChange={(e) => setSettings((prev) => ({ ...prev, awayMessage: e.target.value }))}
                  placeholder="Enter your away message..."
                  className="min-h-[100px] rounded-xl bg-secondary/50"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behavior" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Response Behavior
              </CardTitle>
              <CardDescription>Configure how the chatbot responds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label className="text-foreground">Response Delay (seconds)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    value={settings.responseDelay}
                    onValueChange={(value) => setSettings((prev) => ({ ...prev, responseDelay: value }))}
                    max={10}
                    min={0}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm font-medium text-foreground w-12 text-center">
                    {settings.responseDelay[0]}s
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Add a delay before sending responses for a more natural feel
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Max Concurrent Conversations</Label>
                <Input
                  type="number"
                  value={settings.maxConversations}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, maxConversations: Number.parseInt(e.target.value) }))
                  }
                  className="rounded-xl bg-secondary/50"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Auto-Close Inactive Conversations</Label>
                  <p className="text-sm text-muted-foreground">Automatically close conversations after inactivity</p>
                </div>
                <Switch
                  checked={settings.autoClose}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoClose: checked }))}
                />
              </div>

              {settings.autoClose && (
                <div className="space-y-2">
                  <Label className="text-foreground">Auto-Close After (hours)</Label>
                  <Input
                    type="number"
                    value={settings.autoCloseTime}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, autoCloseTime: Number.parseInt(e.target.value) }))
                    }
                    className="rounded-xl bg-secondary/50"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                </div>
                <Switch
                  checked={settings.notifications}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, notifications: checked }))}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Sound Alerts</Label>
                  <p className="text-sm text-muted-foreground">Play sound when new message arrives</p>
                </div>
                <Switch
                  checked={settings.soundAlerts}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, soundAlerts: checked }))}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-foreground">Email Alerts</Label>
                  <p className="text-sm text-muted-foreground">Receive email notifications for important events</p>
                </div>
                <Switch
                  checked={settings.emailAlerts}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, emailAlerts: checked }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Advanced Settings
              </CardTitle>
              <CardDescription>Advanced configuration options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  These settings are for advanced users. Changing them incorrectly may affect chatbot behavior.
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">API Webhook URL</Label>
                <Input placeholder="https://your-webhook.com/endpoint" className="rounded-xl bg-secondary/50" />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Custom Headers (JSON)</Label>
                <Textarea
                  placeholder='{"Authorization": "Bearer token"}'
                  className="min-h-[100px] rounded-xl bg-secondary/50 font-mono text-sm"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
