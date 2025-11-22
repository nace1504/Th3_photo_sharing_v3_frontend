import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  Divider,
  Button
} from "@mui/material";
import fetchModel from "../../lib/fetchModelData";

function UserComments() {
  const { userId } = useParams();
  const [comments, setComments] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Lấy thông tin user để hiện tên
    fetchModel(`/user/${userId}`).then((res) => setUser(res.data));
    
    // Lấy danh sách comment
    fetchModel(`/photo/commentsOfUser/${userId}`) // Lưu ý đường dẫn API phải khớp Backend
      .then((res) => setComments(res.data))
      .catch((err) => console.error(err));
  }, [userId]);

  // Hàm load ảnh từ thư mục images (giống UserPhotos)
  const imagesCtx = require.context("../../images", false, /\.(png|jpe?g|gif|webp|svg)$/);
  const getImage = (name) => {
    try { return imagesCtx(`./${name}`); } catch { return null; }
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Comments by {user ? `${user.first_name} ${user.last_name}` : "..."}
      </Typography>
      
      <Button component={Link} to={`/users/${userId}`} variant="outlined" sx={{ mb: 2 }}>
        Back to User Detail
      </Button>

      <List>
        {comments.map((c) => (
          <React.Fragment key={c._id}>
            <ListItem alignItems="flex-start" component={Link} to={`/photos/${c.user_id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListItemAvatar>
                {/* Hiển thị thumbnail ảnh mà user đã comment vào */}
                <Avatar variant="square" src={getImage(c.file_name)} alt="photo" sx={{ width: 60, height: 60, marginRight: 2 }} />
              </ListItemAvatar>
              <ListItemText
                primary={<Typography variant="subtitle1">"{c.comment}"</Typography>}
                secondary={
                  <Typography variant="caption" color="text.secondary">
                    On photo: {c.file_name} - {new Date(c.date_time).toLocaleDateString()}
                  </Typography>
                }
              />
            </ListItem>
            <Divider variant="inset" component="li" />
          </React.Fragment>
        ))}
        {comments.length === 0 && <Typography>No comments found.</Typography>}
      </List>
    </div>
  );
}

export default UserComments;