import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Home } from './src/pages/Home.tsx';
import { Login } from './src/pages/Login.tsx';
import { Cadastro } from './src/pages/Cad.tsx';
import { CadProf } from './src/pages/CadProf.tsx';
import { CadResp } from './src/pages/CadResp.tsx';
import { Dashboard } from './src/pages/Dash.tsx';
import { HomeRestrita } from './src/pages/Restrita.tsx';

export function AppRoutes() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route index element={<Home />} />
                    <Route path="/Login" element={<Login />} />
                    <Route path="/Cadastro" element={<Cadastro />} />
                    <Route path="/CadProf" element={<CadProf />} />
                    <Route path="/CadResp" element={<CadResp />} />
                    <Route path="/Restrita" element={<HomeRestrita />} />
                    <Route path="/Dashboard" element={<Dashboard />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}