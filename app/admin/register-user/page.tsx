"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "@/lib/validations/userSchema";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { useState } from "react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from 'sonner';
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useRouter } from "next/navigation";

type FormData = z.infer<typeof userSchema>;

export default function RegisterUser() {
//   const { toast } = useToast();
  const [loading, setLoading] = useState(false);
   const router = useRouter();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    console.log("data lets see",data)
    try {
      const user = await axios.post("/api/users/register", data);
      console.log("registration", user.data?.user?.id)
      const userId = user?.data?.user?.id;
      toast.success( "User registered successfully." );

      setTimeout(() => {
        router.push(`/admin/fingerprint-capture/${userId}`);
      }, 1000);

    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong." );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
    <Card className="max-w-xl mx-auto mt-10">
      <CardContent className="space-y-4 py-6">
        <h2 className="text-2xl font-bold text-center">Register New Employee</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input {...register("fullName")} placeholder="John Doe" />
            {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
          </div>

          <div>
            <Label>Phone Number</Label>
            <Input {...register("phoneNumber")} placeholder="08012345678" />
            {errors.phoneNumber && <p className="text-red-500 text-sm">{errors.phoneNumber.message}</p>}
          </div>

          <div>
            <Label>Employee ID</Label>
            <Input {...register("employeeId")} placeholder="EMP123" />
            {errors.employeeId && <p className="text-red-500 text-sm">{errors.employeeId.message}</p>}
          </div>
           <div>
            <Label>Password</Label>
            <Input {...register("password")} placeholder="Password" />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>
           <div>
            <Label>Email</Label>
            <Input {...register("email")} placeholder="Email"/>
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>
          <div>
            <Label>Role</Label>
            <Select onValueChange={(value) => setValue("role", value as FormData["role"])}>
              <SelectTrigger>
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="supervisor">Supervisor</SelectItem>
                <SelectItem value="employee">Employee</SelectItem>
              </SelectContent>
            </Select>
            {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
          </div>

          <div>
            <Label>Department</Label>
            <Input {...register("department")} placeholder="ICT" />
            {errors.department && <p className="text-red-500 text-sm">{errors.department.message}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </Button>
        </form>
      </CardContent>
    </Card>
  </DashboardLayout>
  );
}
