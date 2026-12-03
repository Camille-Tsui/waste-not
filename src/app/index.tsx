import { Redirect } from "expo-router";
import { useAuth } from "../context/AuthContext";

// App entry point: send logged-in users to the app, everyone else to Log In
export default function Index() {
  const { session } = useAuth();

  return <Redirect href={session ? "/scanner" : "/login"} />;
}
