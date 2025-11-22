import React, { useState, useEffect } from "react";
import { Typography, Button } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import "./styles.css";
// Xóa dòng import models cũ
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Gọi API lấy thông tin chi tiết User
    fetchModel(`/user/${userId}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => console.error(error));
  }, [userId]);

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <>
      <Typography variant="h4" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      <Typography><strong>Location:</strong> {user.location}</Typography>
      <Typography><strong>Occupation:</strong> {user.occupation}</Typography>
      <Typography><strong>Description:</strong> {user.description}</Typography>
      
      <Button
        variant="contained"
        component={Link}
        to={`/photos/${userId}`}
        style={{ marginTop: "20px", marginRight: "10px" }}
      >
        View Photos
      </Button>
    </>
  );
}

export default UserDetail;