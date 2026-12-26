import { BrowserRouter,Routes, Navigate, Route } from 'react-router-dom';

import Login from './pages/Login'
import Register from './pages/Register';

import JobseekerDashboard from './pages/JobseekerDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Jobs from './pages/Jobs';
import PostJobs from './pages/PostJobs';
import MyApplications from './pages/MyApplications';
import RecruiterApplications from './pages/RecruiterApplications';
import ManageUsers from './pages/ManageUsers';
import ManageJobs from './pages/ManageJobs';
import Chatbot from './components/Chatbot';

//Protected route
const ProtectedRoute = ({allowedRoles, children}) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") ||  "null");

  if(!token  || !user) {
    return <Navigate to="/login" replace />;
  }
   if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


function App() {


  return (
  <BrowserRouter>
  <Routes>

    <Route path='/' element={<Navigate to="/login" />} />
    <Route path='/login' element={<Login />} />
    <Route path='/register' element={<Register />} />

    <Route 
       path='/jobseeker-dashboard'
       element ={ 
        <ProtectedRoute allowedRoles={["jobseeker"]}>
          <JobseekerDashboard />
        </ProtectedRoute>
       }
    
    />
     <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />


        <Route 
        path="/jobs"
        element={
          <ProtectedRoute allowedRoles={["jobseeker"]}>
            <Jobs />
          </ProtectedRoute>
        }
/>


<Route
  path="/post-job"
  element={
    <ProtectedRoute allowedRoles={["recruiter"]}>
      <PostJobs />
    </ProtectedRoute>
  }
/>

<Route
path='/my-applications'
element={
  <ProtectedRoute allowedRoles={["jobseeker"]}>
    <MyApplications />
  </ProtectedRoute>
}

/>

<Route 
path="/recruiter-applications"
element={
  <ProtectedRoute allowedRoles={["recruiter"]}>
    <RecruiterApplications />
  </ProtectedRoute>
}

/>

<Route
 path='/manage-users'
 element={
  <ProtectedRoute allowedRoles={["admin"]}>
    <ManageUsers />
  </ProtectedRoute>
 }

  />
  <Route
  path="/manage-jobs"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <ManageJobs />
    </ProtectedRoute>
  }
/>


  </Routes>

<Chatbot />
  
  
  </BrowserRouter>
   )
  
}

export default App;
