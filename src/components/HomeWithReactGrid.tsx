import {
  Box,
  Button,
  Typography,
  Avatar,
  CircularProgress,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { deleteUser, getAllUsers } from "../services/employeeService";

export type FormData = {
  empId?: number;
  name: string;
  gender: string;
  profilePic: string;
  departments: string[];
  startDate: string;
  salary: number;
  notes: string;
};

const Home = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(id)
        .then(() => {
          setUsers((prevUsers) => prevUsers.filter((user) => user.empId !== id));
        })
        .catch((error) => {
          console.error("Delete failed:", error);
        });
    } else {
      alert("Employee not deleted");
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getAllUsers();
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Define DataGrid Columns
  const columns: GridColDef[] = [
    {
      field: "profilePic",
      headerName: "Profile",
      width: 100,
      renderCell: (params) => (
        <Avatar>{params.row.profilePic?.charAt(0).toUpperCase()}</Avatar>
      ),
      sortable: false,
      filterable: false,
    },
    { field: "name", headerName: "Name", width: 180 },
    { field: "gender", headerName: "Gender", width: 120 },
    {
      field: "departments",
      headerName: "Departments",
      width: 200,
      renderCell: (params) => params.row.departments?.join(", "),
    },
    { field: "startDate", headerName: "Start Date", width: 150 },
    {
      field: "salary",
      headerName: "Salary",
      width: 150,
      renderCell: (params) => `₹${params.row.salary.toLocaleString()}`,
    },
    { field: "notes", headerName: "Notes", width: 200 },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <>
          <EditIcon
            onClick={() => navigate(`/editUser/${params.row.empId}`)}
            sx={{ mr: 1, cursor: "pointer", color: "primary.main" }}
          />
          <DeleteIcon
            onClick={() => {
              if (params.row.empId !== undefined) {
                handleDelete(params.row.empId);
              }
            }}
            sx={{ cursor: "pointer", color: "error.main" }}
          />
        </>
      ),
      sortable: false,
      filterable: false,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* =====Logo and App Name===== */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Link
          to="/"
          style={{ display: "flex", textDecoration: "none", color: "inherit" }}
        >
          <Avatar
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Logo"
            sx={{ mr: 2 }}
          />
          <Typography variant="h5">Employee Payroll App</Typography>
        </Link>
      </Box>

      {/* Title + Add User */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6">Employee Details</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/addUser")}
        >
          Add User
        </Button>
      </Box>

      {/* ======Employee Grid===== */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <DataGrid
          rows={users.map((u) => ({ id: u.empId, ...u }))}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10, 20]}
          initialState={{
            pagination: { paginationModel: { pageSize: 5, page: 0 } },
          }}
          disableRowSelectionOnClick
        />
      )}
    </Box>
  );
};

export default Home;
