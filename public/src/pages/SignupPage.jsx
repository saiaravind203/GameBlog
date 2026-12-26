import AuthForm from "../components/auth/AuthForm";
import AuthLayout from "../components/auth/AuthLayout";

export default function SignupPage() {
  return (
    <AuthLayout
      title="Join the players."
      subtitle="Create an account and share what you love playing."
    >
      <AuthForm signup />
    </AuthLayout>
  );
}
