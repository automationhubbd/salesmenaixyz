"use client"

import { useState } from "react"
import { Users, Plus, Search, Mail, Phone, MoreVertical, CheckCircle, XCircle, Loader2, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Reseller {
  id: string
  name: string
  email: string
  phone: string
  status: "active" | "pending" | "inactive"
  totalSales: number
  commission: number
  joinedDate: string
}

const initialResellers: Reseller[] = [
  {
    id: "1",
    name: "Mohammad Rahman",
    email: "rahman@example.com",
    phone: "+880 1712-345678",
    status: "active",
    totalSales: 125000,
    commission: 12500,
    joinedDate: "2024-01-15",
  },
  {
    id: "2",
    name: "Fatima Begum",
    email: "fatima@example.com",
    phone: "+880 1812-456789",
    status: "active",
    totalSales: 89000,
    commission: 8900,
    joinedDate: "2024-02-01",
  },
  {
    id: "3",
    name: "Karim Hossain",
    email: "karim@example.com",
    phone: "+880 1912-567890",
    status: "pending",
    totalSales: 0,
    commission: 0,
    joinedDate: "2024-03-10",
  },
]

export function ResellerSection() {
  const [resellers, setResellers] = useState<Reseller[]>(initialResellers)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [newReseller, setNewReseller] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const filteredResellers = resellers.filter(
    (reseller) =>
      reseller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reseller.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddReseller = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const reseller: Reseller = {
      id: Date.now().toString(),
      name: newReseller.name,
      email: newReseller.email,
      phone: newReseller.phone,
      status: "pending",
      totalSales: 0,
      commission: 0,
      joinedDate: new Date().toISOString().split("T")[0],
    }
    setResellers((prev) => [...prev, reseller])
    setIsAddDialogOpen(false)
    setNewReseller({ name: "", email: "", phone: "" })
    setLoading(false)
  }

  const handleToggleStatus = (id: string, status: "active" | "inactive") => {
    setResellers((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  const handleDeleteReseller = (id: string) => {
    setResellers((prev) => prev.filter((r) => r.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "inactive":
        return "bg-muted text-muted-foreground border-muted"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  // Calculate totals
  const totalResellers = resellers.length
  const activeResellers = resellers.filter((r) => r.status === "active").length
  const totalSales = resellers.reduce((sum, r) => sum + r.totalSales, 0)
  const totalCommission = resellers.reduce((sum, r) => sum + r.commission, 0)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">
            Reseller Network
          </h1>
          <p className="text-muted-foreground mt-1">Manage and track your reseller partners</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="rounded-xl bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Add Reseller
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Resellers</p>
                <p className="text-xl font-bold text-foreground">{totalResellers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-xl font-bold text-foreground">{activeResellers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Sales</p>
                <p className="text-xl font-bold text-foreground">৳{totalSales.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Commission Paid</p>
                <p className="text-xl font-bold text-foreground">৳{totalCommission.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search resellers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 rounded-xl bg-secondary/50"
        />
      </div>

      {/* Resellers List */}
      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle>Reseller Partners</CardTitle>
          <CardDescription>View and manage your reseller network</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredResellers.map((reseller) => (
              <div
                key={reseller.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                    {reseller.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">{reseller.name}</h4>
                    <Badge variant="outline" className={getStatusColor(reseller.status)}>
                      {reseller.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {reseller.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {reseller.phone}
                    </span>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-foreground">৳{reseller.totalSales.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Total Sales</p>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-green-500">৳{reseller.commission.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Commission</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleToggleStatus(reseller.id, "active")}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Set Active
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleToggleStatus(reseller.id, "inactive")}>
                      <XCircle className="w-4 h-4 mr-2" />
                      Set Inactive
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteReseller(reseller.id)}>
                      Remove Reseller
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>

          {filteredResellers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Resellers Found</h3>
              <p className="text-muted-foreground">Add your first reseller to get started</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Reseller Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="glass-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Reseller</DialogTitle>
            <DialogDescription>Enter reseller details to add them to your network</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                placeholder="Enter full name"
                value={newReseller.name}
                onChange={(e) => setNewReseller((prev) => ({ ...prev, name: e.target.value }))}
                className="rounded-xl bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="Enter email address"
                value={newReseller.email}
                onChange={(e) => setNewReseller((prev) => ({ ...prev, email: e.target.value }))}
                className="rounded-xl bg-secondary/50"
              />
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input
                placeholder="Enter phone number"
                value={newReseller.phone}
                onChange={(e) => setNewReseller((prev) => ({ ...prev, phone: e.target.value }))}
                className="rounded-xl bg-secondary/50"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="rounded-xl bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handleAddReseller}
              disabled={loading}
              className="rounded-xl bg-primary hover:bg-primary/90"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Reseller"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
