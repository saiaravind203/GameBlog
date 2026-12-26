import AuthForm from "../components/auth/AuthForm";
import AuthLayout from "../components/auth/AuthLayout";

export default function SigninPage() {
  return (
    <AuthLayout
      title="Welcome back."
      subtitle="Sign in to pick up where your next story begins."
    >
      <AuthForm />
    </AuthLayout>
  );
}
