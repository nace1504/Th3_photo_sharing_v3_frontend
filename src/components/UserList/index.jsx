import React, { useState, useEffect } from "react";
import {
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Badge,
} from "@mui/material";
// 1. Thay đổi import: Bỏ Link, thêm useNavigate
import { useNavigate } from "react-router-dom"; 
import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);
  // 2. Khởi tạo hook điều hướng
  const navigate = useNavigate();

  useEffect(() => {
    fetchModel("/user/list")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div>
      <List component="nav">
        {users.map((item) => (
          <React.Fragment key={item._id}>
            {/* 3. Bỏ component={Link}, dùng onClick để chuyển trang chi tiết */}
            <ListItemButton 
                onClick={() => navigate(`/users/${item._id}`)}
            >
              <ListItemText primary={`${item.first_name} ${item.last_name}`} />
              
              {/* Bong bóng xanh: Số ảnh (Giữ nguyên, không click) */}
              <Badge 
                badgeContent={item.photo_count} 
                color="success" 
                showZero 
                sx={{ marginRight: 2 }}
              >
                {/* Mẹo: Thêm thẻ span rỗng để Badge hiển thị đẹp hơn nếu cần */}
              </Badge>

              {/* Bong bóng đỏ: Số comment (Xử lý click riêng) */}
              {/* 4. Bọc Badge đỏ trong một thẻ span/div để bắt sự kiện click */}
              <span 
                onClick={(e) => {
                    e.stopPropagation(); // QUAN TRỌNG: Ngăn không cho click lan ra ngoài hàng
                    navigate(`/users/${item._id}/comments`); // Chuyển đến trang comments
                }}
                style={{ cursor: "pointer" }} // Hiển thị con trỏ tay
              >
                  <Badge 
                    badgeContent={item.comment_count} 
                    color="error" 
                    showZero
                  >
                  </Badge>
              </span>

            </ListItemButton>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;