"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet"
import { useCart } from "@/components/cart-context"
import { cn } from "@/lib/utils"
import { motion } from 'framer-motion'

export function SiteNavbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const { items: cartItems, remove: removeFromCart, clear: clearCart, subtotal } = useCart()

  const navLink = "text-sm md:text-[15px] font-medium text-foreground/80 transition-colors"
  const linkClass = (key: string) =>
    cn(
      navLink,
      active === key ? "text-destructive hover:text-destructive" : "hover:text-foreground",
    )
  const motionLink = { whileHover: { y: -3, scale: 1.02 }, whileTap: { scale: 0.98 } }
  const motionBtn = { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } }

  const [search, setSearch] = useState("")

  function onSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    // For now just log — you can wire this into your search route
    console.log('Search for:', search)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          "mt-3 rounded-xl border border-border/40",
          "bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        )}
        aria-label="Primary"
      >
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Sneak Peak home">
            <span className="text-xl font-extrabold tracking-tight">Sneak</span>
            <span className="text-xl font-extrabold tracking-tight text-destructive">Peak</span>
            <span className="sr-only">Pre-loved sneakers marketplace</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <form onSubmit={onSearchSubmit} className="hidden md:flex items-center">
              <label htmlFor="nav-search" className="sr-only">Search</label>
              <input
                id="nav-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sneakers, brands..."
                className="w-64 rounded-md border border-border/40 bg-background/60 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </form>

            <div className="hidden md:flex items-center gap-8">
              <motion.div {...motionLink} className="inline-block">
                <Link href="#" className={linkClass("shop")} onClick={() => setActive("shop")}>
                  Shop
                </Link>
              </motion.div>
              <motion.div {...motionLink} className="inline-block">
                <Link href="#" className={linkClass("sell")} onClick={() => setActive("sell")}>
                  Sell
                </Link>
              </motion.div>
              <motion.div {...motionLink} className="inline-block">
                <Link href="#" className={linkClass("about")} onClick={() => setActive("about")}>
                  About
                </Link>
              </motion.div>
              <motion.div {...motionLink} className="inline-block">
                <Link href="#" className={linkClass("support")} onClick={() => setActive("support")}>
                  Support
                </Link>
              </motion.div>
            </div>
            {/* Cart */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  aria-label="Open cart"
                  className="relative inline-flex items-center justify-center rounded-md p-2 text-foreground/80 hover:text-foreground"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  {cartItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                      {cartItems.length}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Your Cart</SheetTitle>
                </SheetHeader>
                <div className="flex-1 overflow-auto p-4">
                  {cartItems.length === 0 ? (
                    <div className="text-sm text-foreground/70">Your cart is empty.</div>
                  ) : (
                    <ul className="space-y-4">
                      {cartItems.map((item) => (
                        <li key={item.id} className="flex items-center gap-3">
                          <div className="size-16 rounded-md bg-black/5 flex items-center justify-center overflow-hidden">
                            <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-semibold">{item.name}</div>
                            <div className="text-xs text-foreground/70">Qty {item.qty} · PKR {item.price.toLocaleString()}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-sm font-medium">PKR {(item.price * item.qty).toLocaleString()}</div>
                            <button
                              aria-label="Remove item"
                              className="p-1 rounded hover:bg-black/5"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6" />
                                <path d="M14 11v6" />
                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                              </svg>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <SheetFooter>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground/70">Subtotal</span>
                    <span className="text-sm font-semibold">PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                    <Button variant="outline" className="w-full" onClick={clearCart}>Clear all</Button>
                    <Button asChild className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 text-white">
                      <a href="/checkout">Checkout</a>
                    </Button>
                  </div>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md px-3 py-2 text-foreground/80 hover:text-foreground"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-border/40">
            <div className="grid gap-2 p-4">
                <motion.div {...motionLink}>
                  <Link href="#" className={cn(navLink, active === 'shop' && 'text-destructive')} onClick={() => { setActive('shop'); setOpen(false) }}>
                    Shop
                  </Link>
                </motion.div>
                <motion.div {...motionLink}>
                  <Link href="#" className={cn(navLink, active === 'sell' && 'text-destructive')} onClick={() => { setActive('sell'); setOpen(false) }}>
                    Sell
                  </Link>
                </motion.div>
                <motion.div {...motionLink}>
                  <Link href="#" className={cn(navLink, active === 'about' && 'text-destructive')} onClick={() => { setActive('about'); setOpen(false) }}>
                    About
                  </Link>
                </motion.div>
                <motion.div {...motionLink}>
                  <Link href="#" className={cn(navLink, active === 'support' && 'text-destructive')} onClick={() => { setActive('support'); setOpen(false) }}>
                    Support
                  </Link>
                </motion.div>
              <div className="mt-2 flex gap-2">
                <motion.div {...motionBtn} className="w-full">
                  <Button variant="outline" className="w-full bg-transparent">
                    Sign in
                  </Button>
                </motion.div>
                <motion.div {...motionBtn} className="w-full">
                  <Button className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Shop now
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default SiteNavbar
