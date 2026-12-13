import Home from "../Pages/Home/Home";
import Profile from "../Pages/Profile/Profile";
import About from "../Pages/About/About";
import Layout from "../Layout/Mainlayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Router() {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/" index element={<Home />} />
                    <Route path="/profile/:username" element={<Profile />} />
                    <Route path="/about" element={<About />} />
                </Route>

            </Routes>
        </BrowserRouter>

    </>
}

export default Router;
