import { useMutation, useQuery } from "@apollo/client/react";
import { createContext, useContext, useState, useEffect } from "react";
import { GET_PROFILE } from "../graphql/queries";
import { LOGOUT_USER } from "../graphql/mutations";

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { loadi, error, data } = useQuery(GET_PROFILE);
  const [ logoutUser ] = useMutation(LOGOUT_USER)

  useEffect(() => {
    if (loadi) setLoading(true);
    if (error) setLoading(false);
    if (data?.verifyToken?.statusCode == "TOKEN_VERIFIED") {
      setUser(data.verifyToken.user);
    }
    setLoading(false);
  }, [data, error]);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await logoutUser()
      setUser(null)
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
