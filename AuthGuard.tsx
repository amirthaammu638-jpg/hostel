import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRole?: "student" | "admin";
}

export const AuthGuard = ({ children, requireAuth = true, requireRole }: AuthGuardProps) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token && requireAuth) {
      // no token, redirect to login
      navigate("/");
      return;
    }

    if (token) {
      // validate token with your Node.js backend
      fetch("http://localhost:5000/api/auth/verify", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setUser(data.user);
          } else {
            localStorage.removeItem("token");
            navigate("/");
          }
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem("token");
          navigate("/");
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [navigate, requireAuth]);

  useEffect(() => {
    if (!loading && user && requireRole && user.role !== requireRole) {
      // redirect user based on their role
      navigate(user.role === "student" ? "/student/dashboard" : "/admin/dashboard");
    }
  }, [loading, user, requireRole, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
};
