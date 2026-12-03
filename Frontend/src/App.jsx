// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home.jsx";
// import Register from "./pages/Register.jsx";
// import Login from "./pages/Login.jsx";
// import CreatorProfile from "./pages/CreatorProfile.jsx";
// import Creators from "./pages/Creators.jsx";
// import PublicCreatorProfile from "./pages/PublicCreatorProfile.jsx";
// import CreatorDashboard from "./pages/CreatorsDashboard.jsx";
// import CreatePost from "./pages/CreatePostUi.jsx";
// import EditPost from "./pages/EditPost.jsx";
// import GetMembership from "./pages/GetMembership.jsx";
// import CreateMembership from "./pages/CreateMembership.jsx";

// const App = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route path="/register" element={<Register />} />

//         <Route path="/login" element={<Login />} />

//         <Route path="/creator-profile" element={<CreatorProfile />} />

//         <Route path="/creator/:id" element={<PublicCreatorProfile />} />

//         <Route path="/creators" element={<Creators />} />
//         <Route path="/creator-dashboard" element={<CreatorDashboard />} />
//         <Route path="/create-post" element={<CreatePost />} />
//         <Route path="/post/:id/edit" element={<EditPost />} />
//         <Route path="/create-membership" element={<CreateMembership />} />
//         <Route path="/membership/:creatorId" element={<GetMembership />} />
//       </Routes>
//     </BrowserRouter>
//   );
// };

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";

import CreatorProfile from "./pages/CreatorProfile.jsx";
import Creators from "./pages/Creators.jsx";
import PublicCreatorProfile from "./pages/PublicCreatorProfile.jsx";

import CreatorDashboard from "./pages/CreatorsDashboard.jsx";
import CreatePost from "./pages/CreatePostUi.jsx";
import EditPost from "./pages/EditPost.jsx";

import GetMembership from "./pages/GetMembership.jsx";
import CreateMembership from "./pages/CreateMembership.jsx";

// NEW PAGE
import PostDetail from "./pages/PostDetail.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTHENTICATION */}
        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        {/* CREATOR PROFILE SETUP */}
        <Route path="/creator-profile" element={<CreatorProfile />} />

        {/* SUPPORTER EXPLORE */}
        <Route path="/creators" element={<Creators />} />

        {/* PUBLIC CREATOR PROFILE */}
        <Route path="/creator/:id" element={<PublicCreatorProfile />} />

        {/* NEW POST DETAIL PAGE */}
        <Route path="/posts/:id" element={<PostDetail />} />

        {/* CREATOR DASHBOARD */}
        <Route path="/creator-dashboard" element={<CreatorDashboard />} />

        {/* CREATE POST */}
        <Route path="/create-post" element={<CreatePost />} />

        {/* EDIT POST */}
        <Route path="/post/:id/edit" element={<EditPost />} />

        {/* MEMBERSHIP */}
        <Route path="/create-membership" element={<CreateMembership />} />

        <Route path="/membership/:creatorId" element={<GetMembership />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
