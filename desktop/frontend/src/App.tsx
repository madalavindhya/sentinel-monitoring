import {

    BrowserRouter,

    Routes,

    Route

} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Processes from "./pages/Processes";
import Network from "./pages/Network";
import Performance from "./pages/Performance";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

export default function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route element={<MainLayout />}>

                    <Route path="/" element={<Dashboard />} />

                    <Route path="/processes" element={<Processes />} />

                    <Route path="/network" element={<Network />} />

                    <Route path="/performance" element={<Performance />} />

                    <Route path="/alerts" element={<Alerts />} />

                    <Route path="/settings" element={<Settings />} />

                </Route>

            </Routes>

        </BrowserRouter>

    );

}