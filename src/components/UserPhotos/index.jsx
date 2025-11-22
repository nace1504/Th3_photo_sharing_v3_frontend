import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

import {
  Typography,
  Card,
  CardContent,
  CardMedia,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

// Giữ nguyên logic lấy ảnh từ thư mục local
const imagesCtx = require.context(
  "../../images",
  false,
  /\.(png|jpe?g|gif|webp|svg)$/
);
const getImage = (fileName) => {
  try {
    return imagesCtx(`./${fileName}`);
  } catch {
    return null;
  }
};

// Hàm format ngày tháng
function fmt(dt) {
  try {
    return new Date(dt).toLocaleString("vi-VN");
  } catch {
    return String(dt);
  }
}

function UserPhotos() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    // 1. Lấy thông tin User để hiện tên
    fetchModel(`/user/${userId}`)
      .then((res) => setUser(res.data))
      .catch((e) => console.error(e));

    // 2. Lấy danh sách Photos của User từ Backend
    // Lưu ý đường dẫn này phải khớp với Backend PhotoRouter
    fetchModel(`/photosOfUser/${userId}`)
      .then((res) => setPhotos(res.data))
      .catch((e) => console.error(e));
  }, [userId]);

  if (!user) return <Typography>Loading user...</Typography>;

  return (
    <div className="user-photos">
      <Typography variant="h4" component="h2" gutterBottom>
        Photos of {user.first_name} {user.last_name}
      </Typography>

      {photos.length === 0 && <Typography>No photos found.</Typography>}

      {photos.map((p) => {
        const imgSrc = getImage(p.file_name);

        return (
          <Card key={p._id} sx={{ marginBottom: 3 }}>
            {imgSrc ? (
              <CardMedia
                component="img"
                image={imgSrc}
                alt={p.file_name}
                sx={{ display: "block" }}
              />
            ) : (
              <CardContent>
                <Typography color="error">
                  File not found in src/images: <code>{p.file_name}</code>
                </Typography>
              </CardContent>
            )}

            <CardContent>
              <Typography variant="caption" color="textSecondary" gutterBottom>
                Posted: {fmt(p.date_time)}
              </Typography>

              <Typography variant="h6" component="div" sx={{ marginTop: 2 }}>
                Comments:
              </Typography>

              {(!p.comments || p.comments.length === 0) && (
                <Typography
                  variant="body2"
                  sx={{ fontStyle: "italic", color: "#666" }}
                >
                  No comments.
                </Typography>
              )}

              <List disablePadding>
                {p.comments &&
                  p.comments.map((c, index) => (
                    <React.Fragment key={c._id}>
                      <ListItem alignItems="flex-start" disableGutters>
                        <ListItemText
                          primary={c.comment}
                          secondary={
                            <React.Fragment>
                              <Link to={`/users/${c.user._id}`} style={{ textDecoration: "none", fontWeight: "bold" }}>
                                {c.user.first_name} {c.user.last_name}
                              </Link>{" "}
                              •{" "}
                              <span style={{ color: "#666" }}>
                                {fmt(c.date_time)}
                              </span>
                            </React.Fragment>
                          }
                        />
                      </ListItem>
                      {index < p.comments.length - 1 && (
                        <Divider component="li" />
                      )}
                    </React.Fragment>
                  ))}
              </List>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
export default UserPhotos;