'use client'
import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";

const departments = ["All Departments", "HR", "Finance", "IT", "Marketing"];

// const dataCards = [
//   { title: "Average Absent", value: 5 },
//   { title: "Average Present", value: 25 },
//   { title: "Average Lateness", value: 3 },
//   { title: "Average Early", value: 4 },
//   { title: "QR Code Users", value: 20 },
//   { title: "Fingerprint Users", value: 10 },
// ];
 



const barData7Days = [
  { department: "HR", lateness: 5 },
  { department: "Finance", lateness: 3 },
  { department: "IT", lateness: 7 },
  { department: "Marketing", lateness: 2 },
];

const barData30Days = [
  { department: "HR", absent: 12 },
  { department: "Finance", absent: 8 },
  { department: "IT", absent: 15 },
  { department: "Marketing", absent: 6 },
];

const lineData = [
  { month: "Jan", absent: 10 },
  { month: "Feb", absent: 8 },
  { month: "Mar", absent: 12 },
  { month: "Apr", absent: 7 },
  { month: "May", absent: 9 },
  { month: "Jun", absent: 11 },
  { month: "Jul", absent: 6 },
  { month: "Aug", absent: 10 },
  { month: "Sep", absent: 5 },
  { month: "Oct", absent: 7 },
  { month: "Nov", absent: 9 },
  { month: "Dec", absent: 4 },
];

const pieDataAbsentPresent = [
  { name: "Present", value: 80 },
  { name: "Absent", value: 20 },
];

const pieDataLateEarly = [
  { name: "Late", value: 30 },
  { name: "Early", value: 70 },
];

const COLORS = ["#0088FE", "#FF8042"];

export default function AdminDashboard() {
  const [selectedDept, setSelectedDept] = useState("All Departments");
  const [dataCards, setDataCards] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

   useEffect(() => {

    async function checkScanner() {
      try {
        const res = await fetch("http://localhost:3000/api/dashboard/summary");

        const data = await res.json();
        console.log("summary data front end", data)
        if (!res.ok) throw new Error("Scanner not reachable");
        
        setDataCards(data);
      } catch {
        
      }
    }
    checkScanner()
})

  return (
    <DashboardLayout>
    <div className="space-y-6 p-6">
      {/* Slicer */}
      <div className="w-64">
        <Select onValueChange={setSelectedDept} defaultValue={selectedDept}>
          <SelectTrigger>
            <SelectValue placeholder="Select Department" />
          </SelectTrigger>
          <SelectContent>
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {dataCards.map((card) => (
          <Card key={card.title} className="shadow-md">
            <CardContent className="p-6">
              <h4 className="text-lg font-medium mb-2">{card.title}</h4>
              <p className="text-3xl font-bold">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4">
          <h4 className="text-lg font-medium mb-4">Lateness by Department (7 Days)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData7Days}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="lateness" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4">
          <h4 className="text-lg font-medium mb-4">Absent by Department (30 Days)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData30Days}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="absent" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-4">
        <h4 className="text-lg font-medium mb-4">Absent Trend Over 12 Months</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="absent" stroke="#ff7300" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <h4 className="text-lg font-medium mb-4">Present vs Absent</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieDataAbsentPresent}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieDataAbsentPresent.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4">
          <h4 className="text-lg font-medium mb-4">Lateness vs Early</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieDataLateEarly}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieDataLateEarly.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  </DashboardLayout>
  );
}
