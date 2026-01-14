import type { Metadata } from "next"
import { Settings } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Settings | Salesman Chatbot",
  description: "Manage your account and workspace settings",
}

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">
              Settings
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Personal info, language, notification ar workspace preference manage korun.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Account related basic information update korun</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input placeholder="Apnar full name" className="rounded-xl bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="example@gmail.com" className="rounded-xl bg-secondary/50" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input placeholder="+8801XXXXXXXXX" className="rounded-xl bg-secondary/50" />
            </div>
            <div className="pt-2">
              <Button className="rounded-xl">Save changes</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Language, theme ar notification preference set korun</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">Primary Language</p>
                <p className="text-xs text-muted-foreground">
                  Bangla base thakbe, English fallback hisebe support paben
                </p>
              </div>
              <Input defaultValue="Bangla (primary), English (secondary)" className="max-w-[220px] rounded-xl bg-secondary/50" />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">Email Notifications</p>
                <p className="text-xs text-muted-foreground">
                  Payment, order ar important activity te mail paben
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">In-app Notifications</p>
                <p className="text-xs text-muted-foreground">
                  Bell icon e real-time notification paben
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">Dark Mode</p>
                <p className="text-xs text-muted-foreground">
                  Raat e use korar jonno eye-friendly interface
                </p>
              </div>
              <span className="text-xs text-muted-foreground">Top-right toggle diye control kora jabe</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

