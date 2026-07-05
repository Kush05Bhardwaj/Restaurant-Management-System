"use client"

import { CalendarDays, Clock3, ShieldCheck, UsersRound } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { staff } from "@/lib/mock/data"
import { StatusChip } from "@/components/shared/status-chip"

const team = staff.map((member, index) => ({
  ...member,
  attendance: [96, 91, 88][index],
  permissions: index === 0 ? ["POS", "Reports", "Tables"] : index === 1 ? ["Kitchen", "Inventory"] : ["POS", "Customers"],
  schedule: ["Mon Tue Thu Fri", "Tue Wed Thu Sat", "Wed Fri Sat Sun"][index],
}))

export function StaffView() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Staff management</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Staff</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Manage roles, attendance, permissions, and schedules for the restaurant team.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <Metric title="Team" value={String(team.length)} icon={<UsersRound />} />
        <Metric title="Avg attendance" value="92%" icon={<Clock3 />} />
        <Metric title="Roles" value="3" icon={<ShieldCheck />} />
        <Metric title="Scheduled" value="Tonight" icon={<CalendarDays />} />
      </div>
      <Tabs defaultValue="roles" className="space-y-4">
        <TabsList><TabsTrigger value="roles">Roles</TabsTrigger><TabsTrigger value="attendance">Attendance</TabsTrigger><TabsTrigger value="permissions">Permissions</TabsTrigger><TabsTrigger value="schedules">Schedules</TabsTrigger></TabsList>
        <TabsContent value="roles" className="grid gap-4 lg:grid-cols-3">{team.map((member) => <StaffCard key={member.id} member={member} mode="role" />)}</TabsContent>
        <TabsContent value="attendance" className="grid gap-4 lg:grid-cols-3">{team.map((member) => <StaffCard key={member.id} member={member} mode="attendance" />)}</TabsContent>
        <TabsContent value="permissions" className="grid gap-4 lg:grid-cols-3">{team.map((member) => <StaffCard key={member.id} member={member} mode="permissions" />)}</TabsContent>
        <TabsContent value="schedules" className="grid gap-4 lg:grid-cols-3">{team.map((member) => <StaffCard key={member.id} member={member} mode="schedule" />)}</TabsContent>
      </Tabs>
    </div>
  )
}

function Metric({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return <Card><CardContent className="flex items-center justify-between p-5"><div><p className="text-sm text-muted-foreground">{title}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div><div className="text-muted-foreground">{icon}</div></CardContent></Card>
}

function StaffCard({ member, mode }: { member: (typeof team)[number]; mode: "role" | "attendance" | "permissions" | "schedule" }) {
  return (
    <Card>
      <CardHeader><div className="flex items-start justify-between"><div><CardTitle className="text-lg">{member.name}</CardTitle><CardDescription>{member.role}</CardDescription></div><StatusChip status={member.status} /></div></CardHeader>
      <CardContent className="space-y-3">
        {mode === "role" && <p className="text-sm text-muted-foreground">Shift role: <span className="font-medium text-foreground">{member.role}</span></p>}
        {mode === "attendance" && <><Progress value={member.attendance} /><p className="text-sm text-muted-foreground">{member.attendance}% attendance this month</p></>}
        {mode === "permissions" && <div className="flex flex-wrap gap-2">{member.permissions.map((permission) => <StatusChip key={permission} status={permission} />)}</div>}
        {mode === "schedule" && <p className="text-sm text-muted-foreground">{member.shift}<br />{member.schedule}</p>}
      </CardContent>
    </Card>
  )
}
