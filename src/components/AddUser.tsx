import { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import {
  Box,
  Button,
  TextField,
  Checkbox,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  FormGroup,
  FormLabel,
  FormControl,
  FormControlLabel,
  Typography,
  Grid,
  Avatar,
  Slider
} from '@mui/material';
import { Male, Female, Person } from '@mui/icons-material';
import { addUser, getUserById, updateUser } from '../services/employeeService';

export type FormData = {
  empId?: number;
  name: string;
  gender: string;
  profilePic: string;
  departments: string[];
  startDay: string;
  startMonth: string;
  startYear: string;
  salary: number;
  notes: string;
};

const profilePics = [
  {
    label: 'Male',
    value: 'male',
    icon: (
      <Avatar>
        <Male />
      </Avatar>
    ),
  },
  {
    label: 'Female',
    value: 'female',
    icon: (
      <Avatar>
        <Female />
      </Avatar>
    ),
  },
  {
    label: 'Other',
    value: 'other',
    icon: (
      <Avatar>
        <Person />
      </Avatar>
    ),
  },
];

const departmentOptions = ['HR', 'Sales', 'Finance', 'Engineer', 'Others'];
const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const years = Array.from({ length: 50 }, (_, i) => (1975 + i).toString());

const AddUser = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const [form, setForm] = useState<FormData>({
    name: '',
    profilePic: '',
    gender: '',
    departments: [],
    salary: 0,
    startDay: '',
    startMonth: '',
    startYear: '',
    notes: '',
  });

  useEffect(() => {
    if (isEdit) {
      getUserById(Number(id))
        .then((res) => {
          const data = res.data;

          console.log(data);

          setForm(data);
          const [d, m, y] = data.startDate.split("-");
          setDay(d);
          setMonth(m);
          setYear(y);
        })
        .catch((err) => {
          console.error("Failed to fetch user", err);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async () => {
    const startDate = `${day}-${month}-${year}`;
    const payload = { ...form, startDate };
    try {
      if (isEdit && payload.empId) {
        await updateUser(payload.empId, payload);
      } else {
        await addUser(payload);

      }
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  const handleReset = () => {
    setForm({
      name: '', profilePic: '', gender: '', departments: [],
      salary: 0, startDay: '', startMonth: '', startYear: '', notes: '',
    });
  };

  const handleCancel = () => navigate('/');

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDepartmentsChange = (departments: any) => {
    setForm((prev) => {
      const updated = prev.departments.includes(departments)
        ? prev.departments.filter((d) => d !== departments)
        : [...prev.departments, departments];
      return { ...prev, departments: updated };
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Link to="/" style={{ display: 'flex', textDecoration: 'none', color: 'inherit' }}>
          <Avatar
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Logo"
            sx={{ mr: 2 }}
          />
          <Typography variant="h5">Employee Payroll</Typography>
        </Link>
      </Box>

      <Box sx={{ maxWidth: 500, mx: 'auto' }}>
        <Typography variant="h6" gutterBottom>Employee Payroll Form</Typography>

        <TextField fullWidth label="Name" name="name" value={form.name} sx={{ mb: 2 }} onChange={handleChange} />

        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Profile Picture</FormLabel>
          <RadioGroup row name="profilePic" value={form.profilePic} onChange={handleChange}>
            {profilePics.map((pic) => (
              <FormControlLabel
                key={pic.value}
                value={pic.value}
                control={<Radio />}
                label={pic.icon}
              />
            ))}
          </RadioGroup>
        </FormControl>

        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Gender</FormLabel>
          <RadioGroup row name="gender" value={form.gender} onChange={handleChange}>
            <FormControlLabel value="male" control={<Radio />} label="Male" />
            <FormControlLabel value="female" control={<Radio />} label="Female" />
            <FormControlLabel value="other" control={<Radio />} label="Other" />
          </RadioGroup>
        </FormControl>

        <FormControl sx={{ mb: 2 }}>
          <FormLabel>Department</FormLabel>
          <FormGroup row>
            {departmentOptions.map((dept) => (
              <FormControlLabel
                key={dept}
                control={<Checkbox checked={form.departments.includes(dept)} onChange={() => handleDepartmentsChange(dept)} />}
                label={dept}
              />
            ))}
          </FormGroup>
        </FormControl>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <FormLabel>Salary: ₹{form.salary.toLocaleString()}</FormLabel>
          <Slider
            value={form.salary}
            onChange={(_, value) => setForm((prev) => ({ ...prev, salary: value as number }))}
            min={10000}
            max={100000}
            step={1000}
            valueLabelDisplay="auto"
          />
        </FormControl>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <FormLabel>Start Date</FormLabel>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <Select fullWidth name="startDay" value={day} onChange={(e) => setDay(e.target.value)} displayEmpty>
                <MenuItem value="">Day</MenuItem>
                {days.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
              </Select>
            </Grid>
            <Grid item xs={4}>
              <Select fullWidth name="startMonth" value={month} onChange={(e) => setMonth(e.target.value)} displayEmpty>
                <MenuItem value="">Month</MenuItem>
                {months.map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
              </Select>
            </Grid>
            <Grid item xs={4}>
              <Select fullWidth name="startYear" value={year} onChange={(e) => setYear(e.target.value)} displayEmpty>
                <MenuItem value="">Year</MenuItem>
                {years.map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
              </Select>
            </Grid>
          </Grid>
        </FormControl>

        <TextField fullWidth label="Notes" name="notes" multiline rows={3} value={form.notes} onChange={handleChange} sx={{ mb: 3 }} />

        <Grid container spacing={2}>
          <Grid item xs={4}><Button variant="contained" fullWidth onClick={handleSubmit}>Submit</Button></Grid>
          <Grid item xs={4}><Button variant="outlined" fullWidth onClick={handleReset}>Reset</Button></Grid>
          <Grid item xs={4}><Button variant="text" fullWidth onClick={handleCancel}>Cancel</Button></Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AddUser;
