
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    const userToken = localStorage.getItem("userToken");

    if (!userToken) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
