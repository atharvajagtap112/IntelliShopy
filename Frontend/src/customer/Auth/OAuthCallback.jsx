import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { lOGIN_SUCCESS } from "../../State/Auth/ActionType";

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    const refreshToken = searchParams.get("refreshToken");

    if (token) {
      // Store JWT in localStorage — SAME as email/password login!
      localStorage.setItem("jwt", token);
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }

      // Dispatch login success to Redux — SAME action. Navigation watches
      // auth.jwt and fetches the profile; fetching here too fired two
      // concurrent /profile calls against the rate limiter.
      dispatch({ type: lOGIN_SUCCESS, payload: token });
    }
    // replace: keep the ?token=... URL out of browser history.
    navigate("/", { replace: true });
  }, [searchParams, dispatch, navigate]);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <p>Signing you in...</p>
    </div>
  );
};

export default OAuthCallback;