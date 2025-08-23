import {
  Box,
  Button,
  Typography,
  Avatar,
  Paper,
  CircularProgress,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { useEffect, useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  deleteUser,
  getAllUsers,
} from "../services/employeeService";
import type { ColumnDef } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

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
          setUsers((prev) => prev.filter((u) => u.empId !== id));
        })
        .catch((err) => console.error("Delete failed:", err));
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

  // React Table Columns
  const columns = useMemo<ColumnDef<FormData>[]>(
    () => [
      {
        accessorKey: "profilePic",
        header: "Profile",
        cell: (info) => (
          <Avatar>{info.row.original.profilePic.charAt(0).toUpperCase()}</Avatar>
        ),
      },
      {
        accessorKey: "name",
        header: "Name",
      },
      {
        accessorKey: "gender",
        header: "Gender",
      },
      {
        accessorKey: "departments",
        header: "Departments",
        cell: (info) => info.getValue<string[]>().join(", "),
      },
      {
        accessorKey: "startDate",
        header: "Start Date",
      },
      {
        accessorKey: "salary",
        header: "Salary",
        cell: (info) => `₹${info.getValue<number>().toLocaleString()}`,
      },
      {
        accessorKey: "notes",
        header: "Note",
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <>
            <EditIcon
              onClick={() => navigate(`/editUser/${row.original.empId}`)}
              sx={{ mr: 1, cursor: "pointer", color: "primary.main" }}
            />
            <DeleteIcon
              onClick={() =>
                row.original.empId && handleDelete(row.original.empId)
              }
              sx={{ cursor: "pointer", color: "error.main" }}
            />
          </>
        ),
      },
    ],
    [navigate]
  );

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Logo and Title */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Link
          to="/"
          style={{
            display: "flex",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <Avatar
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Logo"
            sx={{ mr: 2 }}
          />
          <Typography variant="h5">Employee Payroll App</Typography>
        </Link>
      </Box>

      {/* Header Row */}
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

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableCell key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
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
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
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
