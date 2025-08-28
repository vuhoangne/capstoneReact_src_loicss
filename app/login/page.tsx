import { AuthForm } from "@/components/auth-form"

export const metadata = {
  title: "Đăng nhập - CyberLearn Movies",
  description: "Đăng nhập vào tài khoản CyberLearn Movies để đặt vé xem phim",
}

export default function LoginPage() {
  return <AuthForm mode="login" />
}
