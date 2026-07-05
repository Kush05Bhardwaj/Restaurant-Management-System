"use client"

import { useMemo, useState } from "react"
import { CalendarClock, Check, Clock, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { floorTables, reservationBook, Reservation } from "@/lib/mock/data"
import { StatusChip } from "@/components/shared/status-chip"
import { Timeline } from "@/components/shared/timeline"
import { useToast } from "@/components/providers/ToastProvider"

const times = ["6:00 PM", "6:45 PM", "7:30 PM", "8:00 PM", "8:45 PM", "9:15 PM"]

export function ReservationsView() {
  const [reservations, setReservations] = useState<Reservation[]>(reservationBook)
  const [date, setDate] = useState("2026-07-05")
  const [guest, setGuest] = useState("")
  const [party, setParty] = useState("2")
  const [time, setTime] = useState("7:30 PM")
  const [table, setTable] = useState("T01")
  const [notes, setNotes] = useState("")
  const { toast } = useToast()

  const dayReservations = reservations.filter((reservation) => reservation.date === date)
  const timeline = dayReservations.map((reservation) => ({
    title: `${reservation.time} · ${reservation.guest}`,
    description: `${reservation.party} guests at ${reservation.table}. ${reservation.notes}`,
    time: reservation.status,
  }))
  const availability = useMemo(() => {
    return times.map((slot) => {
      const booked = dayReservations.filter((reservation) => reservation.time === slot).length
      return { slot, open: Math.max(floorTables.length - booked, 0), booked }
    })
  }, [dayReservations])

  function book() {
    if (!guest.trim()) return toast({ title: "Guest required", description: "Add a guest name before booking.", variant: "destructive" })
    const next: Reservation = {
      id: `RES-${Math.floor(Math.random() * 800 + 300)}`,
      guest,
      phone: "+1 (555) 000-0199",
      party: Number(party),
      date,
      time,
      table,
      status: "confirmed",
      notes,
    }
    setReservations((current) => [next, ...current])
    setGuest("")
    setNotes("")
    toast({ title: "Reservation booked", description: `${next.guest} at ${next.time}.`, variant: "success" })
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Table reservation</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Reservations</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Review calendar demand, timeline, slot availability, and create a new booking in one flow.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Booking flow</CardTitle>
            <CardDescription>Create a mock reservation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            <Input label="Guest" value={guest} onChange={(event) => setGuest(event.target.value)} placeholder="Guest name" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Party" type="number" min={1} value={party} onChange={(event) => setParty(event.target.value)} />
              <div>
                <label className="mb-1.5 block text-sm font-medium">Time</label>
                <Select value={time} onValueChange={setTime}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{times.map((slot) => <SelectItem key={slot} value={slot}>{slot}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Table</label>
              <Select value={table} onValueChange={setTable}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{floorTables.map((item) => <SelectItem key={item.id} value={item.label}>{item.label} · {item.seats} seats</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <Textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Guest notes" />
            <Button className="w-full" onClick={book}><UserPlus className="h-4 w-4" /> Book reservation</Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Availability</CardTitle>
              <CardDescription>{date}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {availability.map((slot) => (
                <div key={slot.slot} className="rounded-md border p-4">
                  <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{slot.slot}</span></div>
                  <p className="mt-2 text-2xl font-semibold">{slot.open}</p>
                  <p className="text-sm text-muted-foreground">tables available</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg"><CalendarClock className="h-5 w-5" /> Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 text-center text-sm">
                  {Array.from({ length: 31 }, (_, index) => index + 1).map((day) => {
                    const dayDate = `2026-07-${String(day).padStart(2, "0")}`
                    const count = reservations.filter((reservation) => reservation.date === dayDate).length
                    return (
                      <button key={day} onClick={() => setDate(dayDate)} className={`rounded-md border p-3 ${date === dayDate ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                        <span>{day}</span>
                        {count > 0 && <span className="mt-1 block text-xs opacity-80">{count}</span>}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Timeline</CardTitle>
              </CardHeader>
              <CardContent>{timeline.length ? <Timeline items={timeline} /> : <p className="text-sm text-muted-foreground">No reservations on this date.</p>}</CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-lg">Reservation list</CardTitle></CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {dayReservations.map((reservation) => (
            <div key={reservation.id} className="flex items-center justify-between rounded-md border p-4">
              <div>
                <p className="font-medium">{reservation.guest}</p>
                <p className="text-sm text-muted-foreground">{reservation.time} · {reservation.party} guests · {reservation.table}</p>
              </div>
              <StatusChip status={reservation.status} />
            </div>
          ))}
          <div className="flex items-center gap-2 rounded-md border border-dashed p-4 text-muted-foreground"><Check className="h-4 w-4" /> Availability updates as bookings are added.</div>
        </CardContent>
      </Card>
    </div>
  )
}
