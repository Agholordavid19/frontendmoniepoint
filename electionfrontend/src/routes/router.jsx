import { createBrowserRouter } from "react-router-dom"
import SignupPage from "../auth/Signup.jsx"
import LoginPage from "../auth/Login.jsx"
import HomePage from "../pages/Home.jsx"
import DashboardPage from "../pages/Dashboard.jsx"
import VotingIdPage from "../pages/GenerateId.jsx"
import ContestantPage from "../pages/Contestant.jsx"
import ContestantsPage from "../pages/ContestantsPages.jsx"
import CastVotePage from "../pages/CastVote.jsx";
import ResultsPage from "../pages/ResultPage.jsx";

const router = createBrowserRouter([
    {
        path: "/signup",
        element: <SignupPage />
    },
    {
        path: "/login",
        element: <LoginPage />
    },
    {
        path: "/",
        element: <HomePage />
    },
    {
        path: "/generateid",
        element: <VotingIdPage />
    },
    {
        path: "/dashboard",
        element: <DashboardPage />
    },
    {
        path: "/contestant",
        element: <ContestantPage />
    },
    {
        path: "/result",
        element: <ResultsPage />
    },
    {
        path: "/vote",
        element: <CastVotePage />
    }
])

export default router