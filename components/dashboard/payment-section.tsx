"use client"

import { useState, useEffect } from "react"
import { 
  CreditCard, 
  Plus, 
  History, 
  ArrowDownRight, 
  Loader2, 
  CheckCircle, 
  Smartphone,
  Wallet,
  ArrowUpRight,
  Search,
  Filter
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { createClient } from "@/lib/supabase/client"
import { toast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"

interface Transaction {
  id: string
  amount: number
  method: string
  trx_id: string
  sender_number: string
  status: string
  created_at: string
}

const PRESET_AMOUNTS = [500, 1000, 2000, 5000, 10000]
const MIN_TOPUP = 300

const PAYMENT_METHODS = [
  { id: "bkash", name: "bKash", color: "from-pink-500 to-rose-600", icon: Smartphone },
  { id: "nagad", name: "Nagad", color: "from-orange-500 to-red-600", icon: Smartphone },
  { id: "rocket", name: "Rocket", color: "from-purple-500 to-violet-600", icon: Smartphone },
]

export function PaymentSection() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isTopupDialogOpen, setIsTopupDialogOpen] = useState(false)
  const [amount, setAmount] = useState<string>("")
  const [paymentMethod, setPaymentMethod] = useState("bkash")
  const [trxId, setTrxId] = useState("")
  const [senderNumber, setSenderNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [success, setSuccess] = useState(false)

  const supabase = createClient()
  const numericAmount = Number.parseFloat(amount || "0")
  const isInvalidAmount = Number.isNaN(numericAmount) || numericAmount < MIN_TOPUP

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    setFetching(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user?.email) return

    const { data, error } = await supabase
      .from('payment_transactions')
      .select('*')
      .eq('user_email', user.email)
      .order('created_at', { ascending: false })

    if (data) {
      setTransactions(data)
    }
    setFetching(false)
  }

  const handleTopup = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user?.email) {
        toast({ title: "Error", description: "User not authenticated", variant: "destructive" })
        setLoading(false)
        return
    }

    const numericAmount = parseFloat(amount)
    if (isNaN(numericAmount) || numericAmount < MIN_TOPUP) {
      toast({ title: "Invalid Amount", description: `Minimum topup ৳${MIN_TOPUP}`, variant: "destructive" })
      setLoading(false)
      return
    }

    const { error } = await supabase
      .from('payment_transactions')
      .insert({
        user_email: user.email,
        amount: numericAmount,
        method: paymentMethod,
        trx_id: trxId,
        sender_number: senderNumber,
        status: 'pending'
      })

    if (error) {
        console.error(error)
        toast({ title: "Error", description: "Failed to submit request", variant: "destructive" })
    } else {
        setSuccess(true)
        fetchTransactions()
        setTimeout(() => {
            setIsTopupDialogOpen(false)
            setSuccess(false)
            setTrxId("")
            setSenderNumber("")
            setAmount("")
        }, 2000)
    }
    setLoading(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
      case "pending":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20"
      case "failed":
        return "bg-rose-500/10 text-rose-500 border-rose-500/20"
      default:
        return "bg-secondary text-muted-foreground"
    }
  }

  const totalSpent = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Stats Section */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card className="h-full border-none bg-gradient-to-br from-primary/20 via-primary/5 to-transparent backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-500" />
            <CardHeader className="relative">
              <CardTitle className="text-muted-foreground font-medium text-sm flex items-center gap-2">
                <Wallet className="w-4 h-4" /> Available Balance
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-4xl font-bold tracking-tight mt-2">
                ৳0.00
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Last updated just now
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className="h-full border-none bg-card/40 backdrop-blur-xl relative overflow-hidden">
             <CardHeader>
              <CardTitle className="text-muted-foreground font-medium text-sm flex items-center gap-2">
                <History className="w-4 h-4" /> Total Spent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold tracking-tight mt-2 text-foreground/80">
                ৳{totalSpent.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Lifetime expenditure
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
           <Card className="h-full border-none bg-card/40 backdrop-blur-xl flex flex-col justify-center items-center p-6 text-center group cursor-pointer hover:bg-card/60 transition-all" onClick={() => setIsTopupDialogOpen(true)}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                 <Plus className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Add Funds</h3>
              <p className="text-sm text-muted-foreground mt-1">Top up your account balance</p>
           </Card>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="request" className="w-full">
        <div className="flex items-center justify-between mb-6">
           <TabsList className="bg-secondary/50 backdrop-blur-md p-1 rounded-2xl">
             <TabsTrigger value="request" className="rounded-xl px-6 data-[state=active]:bg-background data-[state=active]:shadow-lg">Top Up Request</TabsTrigger>
             <TabsTrigger value="history" className="rounded-xl px-6 data-[state=active]:bg-background data-[state=active]:shadow-lg">Transaction History</TabsTrigger>
           </TabsList>
        </div>
        
        <TabsContent value="request" className="mt-0">
            <Card className="border-none bg-card/30 backdrop-blur-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <CardHeader>
                    <CardTitle className="text-2xl">Make a Deposit</CardTitle>
                    <CardDescription>Select a method and enter details to add funds instantly.</CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Left Column: Method & Amount */}
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <Label className="text-base font-medium">Select Payment Method</Label>
                                <div className="grid grid-cols-2 gap-4">
                                    {PAYMENT_METHODS.map((method) => (
                                        <div 
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id)}
                                            className={cn(
                                                "relative cursor-pointer group overflow-hidden rounded-2xl border border-border/50 bg-background/50 p-4 transition-all duration-300 hover:shadow-lg hover:border-primary/50",
                                                paymentMethod === method.id && "ring-2 ring-primary border-primary bg-primary/5"
                                            )}
                                        >
                                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${method.color} transition-opacity duration-300`} />
                                            <div className="flex items-center gap-3 relative z-10">
                                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${method.color} flex items-center justify-center text-white shadow-lg`}>
                                                    <method.icon className="w-5 h-5" />
                                                </div>
                                                <span className="font-semibold text-lg">{method.name}</span>
                                            </div>
                                            {paymentMethod === method.id && (
                                                <div className="absolute top-3 right-3 text-primary animate-in zoom-in">
                                                    <CheckCircle className="w-5 h-5 fill-current" />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Label className="text-base font-medium">Select Amount</Label>
                                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                                    {PRESET_AMOUNTS.map((val) => (
                                        <button
                                            key={val}
                                            onClick={() => setAmount(val.toString())}
                                            className={cn(
                                                "py-2 px-3 rounded-xl text-sm font-medium transition-all border",
                                                amount === val.toString() 
                                                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105" 
                                                    : "bg-background/50 hover:bg-accent border-border/50 text-muted-foreground"
                                            )}
                                        >
                                            ৳{val}
                                        </button>
                                    ))}
                                </div>
                                <div className="relative mt-4">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold text-lg">৳</div>
                                    <Input 
                                        type="number" 
                                        placeholder="0.00" 
                                        className="pl-10 h-14 text-2xl font-bold bg-background/50 border-border/50 focus-visible:ring-primary/20 rounded-xl"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        min={MIN_TOPUP}
                                    />
                                    <p className="text-xs text-muted-foreground mt-2">Minimum topup ৳{MIN_TOPUP}</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Transaction Details */}
                        <div className="space-y-8 lg:border-l lg:pl-12 border-border/50">
                             <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                                <h4 className="font-semibold text-primary mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    Payment Instructions
                                </h4>
                                <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground">
                                    <li>Go to your {PAYMENT_METHODS.find(m => m.id === paymentMethod)?.name} app.</li>
                                    <li>Use <span className="font-bold text-foreground">Send Money</span> option.</li>
                                    <li>Send to: <span className="font-mono bg-background px-2 py-1 rounded text-foreground select-all cursor-copy">01956871403</span> (Personal)</li>
                                    <li>Enter the Reference as your user ID or Name.</li>
                                    <li>Copy the Transaction ID and Sender Number.</li>
                                </ol>
                             </div>

                             <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Sender Number</Label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input 
                                            placeholder="01xxxxxxxxx" 
                                            value={senderNumber} 
                                            onChange={e => setSenderNumber(e.target.value)} 
                                            className="pl-10 h-11 bg-background/50 border-border/50"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Transaction ID (TrxID)</Label>
                                    <div className="relative">
                                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input 
                                            placeholder="8N7..." 
                                            value={trxId} 
                                            onChange={e => setTrxId(e.target.value)} 
                                            className="pl-10 h-11 bg-background/50 border-border/50"
                                        />
                                    </div>
                                </div>

                                <Button 
                                    onClick={handleTopup} 
                                    disabled={loading || !trxId || !senderNumber || isInvalidAmount}
                                    className="w-full h-12 text-lg font-medium shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                                    Submit Request
                                </Button>

                                {success && (
                                    <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center gap-3 border border-emerald-500/20 animate-in fade-in slide-in-from-top-2">
                                        <CheckCircle className="w-5 h-5" />
                                        <p className="font-medium">Request submitted successfully!</p>
                                    </div>
                                )}
                             </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-0">
            <Card className="border-none bg-card/30 backdrop-blur-xl">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Transaction History</CardTitle>
                        <CardDescription>View all your past deposits and payments.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" className="h-9 w-9">
                            <Filter className="h-4 w-4" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {fetching ? (
                            <div className="text-center py-12 text-muted-foreground flex flex-col items-center gap-3">
                                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                                <p>Loading transactions...</p>
                            </div>
                        ) : transactions.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground bg-secondary/20 rounded-2xl border border-dashed border-border/50">
                                <History className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                <p>No transactions found</p>
                            </div>
                        ) : (
                            <div className="grid gap-3">
                                {transactions.map((transaction, i) => (
                                    <div
                                        key={transaction.id}
                                        className="flex items-center justify-between p-4 rounded-xl bg-card/50 border border-border/50 hover:bg-card/80 transition-colors group"
                                        style={{ animationDelay: `${i * 50}ms` }}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={cn(
                                                "w-12 h-12 rounded-full flex items-center justify-center border",
                                                transaction.status === 'completed' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 
                                                transaction.status === 'pending' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' : 
                                                'bg-rose-500/10 border-rose-500/20 text-rose-500'
                                            )}>
                                                {transaction.status === 'completed' ? <ArrowDownRight className="w-5 h-5" /> : <History className="w-5 h-5" />}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-foreground flex items-center gap-2">
                                                    {transaction.method.toUpperCase()} Topup
                                                </div>
                                                <div className="text-xs text-muted-foreground mt-0.5">
                                                    {new Date(transaction.created_at).toLocaleDateString()} at {new Date(transaction.created_at).toLocaleTimeString()}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={cn(
                                                "font-bold text-lg",
                                                transaction.status === 'completed' ? 'text-emerald-500' : 'text-foreground'
                                            )}>
                                                +৳{transaction.amount.toLocaleString()}
                                            </div>
                                            <Badge variant="outline" className={cn("mt-1 font-normal capitalize", getStatusColor(transaction.status))}>
                                                {transaction.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>

      {/* Simplified Dialog for quick access (optional, since main UI is better now) */}
      <Dialog open={isTopupDialogOpen} onOpenChange={setIsTopupDialogOpen}>
        <DialogContent className="sm:max-w-md bg-card/90 backdrop-blur-xl border-border/50">
          <DialogHeader>
            <DialogTitle>Add Funds</DialogTitle>
            <DialogDescription>Quick topup shortcut.</DialogDescription>
          </DialogHeader>
          <div className="py-6 flex justify-center">
             <p className="text-center text-muted-foreground">Please use the <b>Top Up Request</b> tab for a better experience.</p>
          </div>
          <DialogFooter>
             <Button onClick={() => setIsTopupDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
