import "./App.css";
import React from "react";
import { Grid, Paper } from "@mui/material"; // Bỏ Typography vì chưa dùng
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Import các components
import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import UserComments from "./components/UserComments"; // <--- QUAN TRỌNG: Phải thêm dòng này

const App = (props) => {
  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar />
          </Grid>
          <div className="main-topbar-buffer" />
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              <UserList />
            </Paper>
          </Grid>
          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                {/* Trang chi tiết user */}
                <Route path="/users/:userId" element={<UserDetail />} />
                
                {/* Trang ảnh của user */}
                <Route path="/photos/:userId" element={<UserPhotos />} />
                
                {/* Trang danh sách comment của user (Điểm thưởng) */}
                <Route path="/users/:userId/comments" element={<UserComments />} />
                
                {/* Trang danh sách user (Mặc định) */}
                <Route path="/users" element={<UserList />} />
                
                {/* Route mặc định nếu không khớp cái nào thì về UserList */}
                <Route path="/" element={<UserList />} />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};
export default App;