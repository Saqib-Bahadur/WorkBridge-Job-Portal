
import './App.css'
import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import WorkerDashboard from "./workerPages/WorkerDashBoard";
import AllJobs from './workerPages/AllJobs';
import MyApplications from './workerPages/MyApplications';
import ProviderDashboard from "./providerPages/ProviderDashBoard";
import CreateJob from "./providerPages/CreateJob";
import MyJobs from "./providerPages/MyJobs";
import Applicants from "./providerPages/Applicants";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path="/worker-dashboard" element={<WorkerDashboard />}>
            <Route index element={<Navigate to="jobs" replace />} />
            <Route path="applications" element={<MyApplications />} />
            <Route path="jobs" element={<AllJobs />} />
          </Route>
          <Route path='/provider-dashboard' element={<ProviderDashboard />}>
          <Route index element={<Navigate to="myjobs" replace />} />
          <Route path="create-job" element={<CreateJob/>}/>
          <Route path='myjobs' element={<MyJobs/>}/>
          <Route path='applicants' element={<Applicants/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
