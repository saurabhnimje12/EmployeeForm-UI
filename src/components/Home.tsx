import {
  Box,
  Button,
  Typography,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteUser, getAllUsers } from '../services/employeeService';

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
    console.log("Emp Id to Delete: ", id);

    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(id)
        .then(() => {
          setUsers((prevUsers) =>
            prevUsers.filter((user) => user.empId !== id)
          );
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
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      {/* =====Logo and App Name===== */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Link to="/" style={{ display: 'flex', textDecoration: 'none', color: 'inherit' }}>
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
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Typography variant="h6">Employee Details</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/addUser')}
        >
          Add User
        </Button>
      </Box>

      {/* ======Employee Table===== */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell>Profile</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Departments</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>Salary</TableCell>
              <TableCell>Note</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No employees found.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user, idx) => (
                <TableRow key={idx}>
                  <TableCell>
                    <Avatar>{user.profilePic.charAt(0).toUpperCase()}</Avatar>
                  </TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.gender}</TableCell>
                  <TableCell>{user.departments?.join(', ')}</TableCell>
                  <TableCell>{user.startDate}</TableCell>
                  <TableCell>₹{user.salary.toLocaleString()}</TableCell>
                  <TableCell>{user.notes}</TableCell>
                   <TableCell>
                  <EditIcon
                    onClick={() => navigate(`/editUser/${user.empId}`)}
                    sx={{ mr: 1, cursor: "pointer", color: "primary.main" }}
                  />
                  <DeleteIcon
                    onClick={() => {
                      if (user.empId !== undefined) {
                        handleDelete(user.empId);
                      } else {
                        console.error("User ID is undefined, cannot delete");
                      }
                    }}
                    sx={{ cursor: "pointer", color: "error.main" }}
                  />
                </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Home;
