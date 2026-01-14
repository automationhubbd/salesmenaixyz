"use client"

import { useState } from "react"
import Image from "next/image"
import { Megaphone, Plus, Search, Trash2, Loader2, Eye, Calendar, Target, BarChart3 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Ad {
  id: string
  title: string
  description: string
  platform: "facebook" | "instagram" | "whatsapp"
  status: "active" | "paused" | "ended"
  impressions: number
  clicks: number
  conversions: number
  budget: number
  spent: number
  startDate: string
  endDate: string
  image: string
}

const initialAds: Ad[] = [
  {
    id: "1",
    title: "Summer Sale Campaign",
    description: "Get up to 50% off on all summer collection items!",
    platform: "facebook",
    status: "active",
    impressions: 45000,
    clicks: 2300,
    conversions: 156,
    budget: 5000,
    spent: 3200,
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    image: "/summer-sale-advertisement-banner-colorful.jpg",
  },
  {
    id: "2",
    title: "New Product Launch",
    description: "Introducing our latest wireless earbuds with premium sound quality",
    platform: "instagram",
    status: "active",
    impressions: 32000,
    clicks: 1800,
    conversions: 89,
    budget: 3000,
    spent: 2100,
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    image: "/wireless-earbuds-product-launch-advertisement.jpg",
  },
  {
    id: "3",
    title: "Flash Sale Alert",
    description: "24-hour flash sale! Don't miss out on incredible deals",
    platform: "whatsapp",
    status: "paused",
    impressions: 18000,
    clicks: 950,
    conversions: 67,
    budget: 2000,
    spent: 1500,
    startDate: "2024-01-10",
    endDate: "2024-01-11",
    image: "/flash-sale-advertisement-urgent.jpg",
  },
]

export function AdsSection() {
  const [ads, setAds] = useState<Ad[]>(initialAds)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterPlatform, setFilterPlatform] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [viewingAd, setViewingAd] = useState<Ad | null>(null)
  const [loading, setLoading] = useState(false)
  const [newAd, setNewAd] = useState({
    title: "",
    description: "",
    platform: "facebook" as const,
    budget: "",
    startDate: "",
    endDate: "",
  })

  const filteredAds = ads.filter((ad) => {
    const matchesSearch =
      ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ad.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPlatform = filterPlatform === "all" || ad.platform === filterPlatform
    const matchesStatus = filterStatus === "all" || ad.status === filterStatus
    return matchesSearch && matchesPlatform && matchesStatus
  })

  const handleAddAd = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const ad: Ad = {
      id: Date.now().toString(),
      title: newAd.title,
      description: newAd.description,
      platform: newAd.platform,
      status: "active",
      impressions: 0,
      clicks: 0,
      conversions: 0,
      budget: Number.parseFloat(newAd.budget),
      spent: 0,
      startDate: newAd.startDate,
      endDate: newAd.endDate,
      image: "/generic-advertisement-banner.png",
    }
    setAds((prev) => [...prev, ad])
    setIsAddDialogOpen(false)
    setNewAd({
      title: "",
      description: "",
      platform: "facebook",
      budget: "",
      startDate: "",
      endDate: "",
    })
    setLoading(false)
  }

  const handleDeleteAd = (id: string) => {
    setAds((prev) => prev.filter((a) => a.id !== id))
  }

  const handleToggleStatus = (id: string) => {
    setAds((prev) =>
      prev.map((ad) => (ad.id === id ? { ...ad, status: ad.status === "active" ? "paused" : "active" } : ad)),
    )
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "facebook":
        return "bg-blue-500"
      case "instagram":
        return "bg-gradient-to-br from-purple-500 to-pink-500"
      case "whatsapp":
        return "bg-green-500"
      default:
        return "bg-muted"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "paused":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "ended":
        return "bg-muted text-muted-foreground border-muted"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  // Calculate totals
  const totalImpressions = ads.reduce((sum, ad) => sum + ad.impressions, 0)
  const totalClicks = ads.reduce((sum, ad) => sum + ad.clicks, 0)
  const totalConversions = ads.reduce((sum, ad) => sum + ad.conversions, 0)
  const totalSpent = ads.reduce((sum, ad) => sum + ad.spent, 0)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">Ads Library</h1>
          <p className="text-muted-foreground mt-1">Manage and track your advertising campaigns</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="rounded-xl bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Create Ad
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Impressions</p>
                <p className="text-xl font-bold text-foreground">{totalImpressions.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Clicks</p>
                <p className="text-xl font-bold text-foreground">{totalClicks.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Conversions</p>
                <p className="text-xl font-bold text-foreground">{totalConversions.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Megaphone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Spent</p>
                <p className="text-xl font-bold text-foreground">৳{totalSpent.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search ads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl bg-secondary/50"
          />
        </div>
        <Select value={filterPlatform} onValueChange={setFilterPlatform}>
          <SelectTrigger className="w-full sm:w-40 rounded-xl bg-secondary/50">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="facebook">Facebook</SelectItem>
            <SelectItem value="instagram">Instagram</SelectItem>
            <SelectItem value="whatsapp">WhatsApp</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-32 rounded-xl bg-secondary/50">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="ended">Ended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Ads List */}
      <div className="grid gap-6">
        {filteredAds.map((ad) => (
          <Card key={ad.id} className="glass-card border-none overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div className="relative w-full md:w-64 h-48 md:h-auto flex-shrink-0">
                  <Image src={ad.image || "/placeholder.svg"} alt={ad.title} fill className="object-cover" />
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-3 h-3 rounded-full ${getPlatformColor(ad.platform)}`} />
                        <span className="text-sm text-muted-foreground capitalize">{ad.platform}</span>
                        <Badge variant="outline" className={getStatusColor(ad.status)}>
                          {ad.status}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{ad.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{ad.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-xl bg-transparent"
                        onClick={() => setViewingAd(ad)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        className="rounded-xl"
                        onClick={() => handleDeleteAd(ad.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Impressions</p>
                      <p className="text-sm font-semibold text-foreground">{ad.impressions.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Clicks</p>
                      <p className="text-sm font-semibold text-foreground">{ad.clicks.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Conversions</p>
                      <p className="text-sm font-semibold text-foreground">{ad.conversions}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Spent / Budget</p>
                      <p className="text-sm font-semibold text-foreground">
                        ৳{ad.spent} / ৳{ad.budget}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {ad.startDate} - {ad.endDate}
                    </div>
                    <Button
                      size="sm"
                      variant={ad.status === "active" ? "outline" : "default"}
                      className={`rounded-xl ${ad.status === "active" ? "bg-transparent" : "bg-primary hover:bg-primary/90"}`}
                      onClick={() => handleToggleStatus(ad.id)}
                    >
                      {ad.status === "active" ? "Pause" : "Resume"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAds.length === 0 && (
        <Card className="glass-card border-none">
          <CardContent className="p-12 text-center">
            <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Ads Found</h3>
            <p className="text-muted-foreground mb-6">Create your first advertisement campaign</p>
          </CardContent>
        </Card>
      )}

      {/* Create Ad Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="glass-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Ad</DialogTitle>
            <DialogDescription>Set up a new advertising campaign</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Ad Title</Label>
              <Input
                placeholder="Enter ad title"
                value={newAd.title}
                onChange={(e) => setNewAd((prev) => ({ ...prev, title: e.target.value }))}
                className="rounded-xl bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Enter ad description"
                value={newAd.description}
                onChange={(e) => setNewAd((prev) => ({ ...prev, description: e.target.value }))}
                className="rounded-xl bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select
                value={newAd.platform}
                onValueChange={(value: "facebook" | "instagram" | "whatsapp") =>
                  setNewAd((prev) => ({ ...prev, platform: value }))
                }
              >
                <SelectTrigger className="rounded-xl bg-secondary/50">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Budget (৳)</Label>
              <Input
                type="number"
                placeholder="0"
                value={newAd.budget}
                onChange={(e) => setNewAd((prev) => ({ ...prev, budget: e.target.value }))}
                className="rounded-xl bg-secondary/50"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={newAd.startDate}
                  onChange={(e) => setNewAd((prev) => ({ ...prev, startDate: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={newAd.endDate}
                  onChange={(e) => setNewAd((prev) => ({ ...prev, endDate: e.target.value }))}
                  className="rounded-xl bg-secondary/50"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="rounded-xl bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleAddAd} disabled={loading} className="rounded-xl bg-primary hover:bg-primary/90">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Ad"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Ad Details Dialog */}
      <Dialog open={!!viewingAd} onOpenChange={(open) => !open && setViewingAd(null)}>
        <DialogContent className="glass-card border-border max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ad Details</DialogTitle>
          </DialogHeader>
          {viewingAd && (
            <div className="space-y-6">
              <div className="relative w-full h-48 rounded-xl overflow-hidden">
                <Image
                  src={viewingAd.image || "/placeholder.svg"}
                  alt={viewingAd.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">{viewingAd.title}</h3>
                <p className="text-muted-foreground mt-2">{viewingAd.description}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card className="glass-card border-none">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-foreground">{viewingAd.impressions.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Impressions</p>
                  </CardContent>
                </Card>
                <Card className="glass-card border-none">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-foreground">{viewingAd.clicks.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Clicks</p>
                  </CardContent>
                </Card>
                <Card className="glass-card border-none">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-foreground">{viewingAd.conversions}</p>
                    <p className="text-sm text-muted-foreground">Conversions</p>
                  </CardContent>
                </Card>
                <Card className="glass-card border-none">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-foreground">
                      {((viewingAd.clicks / viewingAd.impressions) * 100).toFixed(2)}%
                    </p>
                    <p className="text-sm text-muted-foreground">CTR</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
