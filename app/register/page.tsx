import { AuthForm } from "@/components/auth-form"

export const metadata = {
  title: "Đăng ký tài khoản - CyberLearn Movies",
  description: "Tạo tài khoản CyberLearn Movies để đặt vé xem phim dễ dàng",
}

export default function RegisterPage() {
  return <AuthForm mode="register" />
}
