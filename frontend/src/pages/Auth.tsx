import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { authenticateUser, registerUser, setCurrentUser } from "@/utils/auth";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const defaultTab =
    searchParams.get("tab") === "register" ? "register" : "signin";
  const { toast } = useToast();

  // Sign In form state
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");

  // Register form state
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();

    // Authenticate user
    const user = authenticateUser(signInEmail, signInPassword);

    if (!user) {
      toast({
        title: "Login Failed",
        description: "Invalid email or password. Please try again.",
        variant: "destructive",
      });
      return;
    }

    // Set user in localStorage
    setCurrentUser(user);

    if (user.role === "admin") {
      toast({
        title: "Admin signed in successfully!",
        description: `Welcome back, ${user.name}!`,
      });
      navigate("/admin");
    } else {
      toast({
        title: "Signed in successfully!",
        description: `Welcome back, ${user.name}!`,
      });
      navigate("/dashboard");
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate passwords match
    if (registerPassword !== registerConfirmPassword) {
      toast({
        title: "Registration Failed",
        description: "Passwords do not match.",
        variant: "destructive",
      });
      return;
    }

    // Register user
    const user = registerUser(
      registerName,
      registerEmail,
      registerPassword,
      registerPhone
    );

    if (!user) {
      toast({
        title: "Registration Failed",
        description: "Email already exists. Please sign in instead.",
        variant: "destructive",
      });
      return;
    }

    // Set user in localStorage
    setCurrentUser(user);

    toast({
      title: "Account created!",
      description: `Welcome to The Book Today, ${user.name}!`,
    });
    navigate("/dashboard");
  };

  return (
    <PageLayout>
      <div className="min-h-[70vh] flex items-center justify-center py-12">
        <div className="w-full max-w-md mx-auto px-4">
          <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
            <h1 className="font-display font-bold text-2xl text-foreground text-center mb-6">
              Welcome
            </h1>

            {/* Sample Credentials Info */}
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Sample Login Credentials:
              </p>
              <div className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
                <p>
                  <strong>User:</strong> user@example.com / user123
                </p>
                <p>
                  <strong>Admin:</strong> admin@example.com / admin123
                </p>
              </div>
            </div>

            <Tabs defaultValue={defaultTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Email"
                    required
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                    required
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                  />

                  <div className="text-right">
                    <Button variant="link" className="p-0 h-auto text-sm">
                      Forgot Password?
                    </Button>
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Sign In
                  </Button>
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-card px-3 text-muted-foreground">
                        OR
                      </span>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                    Continue with Google
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <Input
                    placeholder="Full Name"
                    required
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    required
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                  />
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={registerPhone}
                    onChange={(e) => setRegisterPhone(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                    required
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="Confirm Password"
                    required
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                  />
                  <Button type="submit" className="w-full" size="lg">
                    Create Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Auth;
