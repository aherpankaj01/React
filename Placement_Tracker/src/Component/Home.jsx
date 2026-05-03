import React, { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  Avatar,
  Grid,
  Chip,
  Container,
  Box,
  Pagination,
  Stack,
  PaginationItem,
} from "@mui/material";
import axios from "axios";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Home = () => {
  const [student, setStudent] = useState([]);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    axios
      .get("https://placementstracker-4.onrender.com/api/students")
      .then((res) => setStudent(res.data))
      .catch(() => alert("something is wrong..."));
  }, []);

  // Pagination logic
  const startIndex = (page - 1) * itemsPerPage;
  const selectedStudents = student.slice(startIndex, startIndex + itemsPerPage);

  const handleChange = (event, value) => {
    setPage(value);
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        Students Dashboard
      </Typography>

      <Grid container spacing={3}>
        {selectedStudents.map((ele) => (
          <Grid item xs={12} sm={6} md={4} key={ele.student_id}>
            <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Avatar
                    src={ele.personal_info?.profile_image}
                    sx={{ width: 60, height: 60 }}
                  />
                  <Box>
                    <Typography variant="h6">
                      {ele.personal_info?.full_name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ID: {ele.student_id}
                    </Typography>
                  </Box>
                </Box>

                <Typography>
                  <b>Gender:</b> {ele.personal_info?.gender}
                </Typography>
                <Typography>
                  <b>DOB:</b> {ele.personal_info?.date_of_birth}
                </Typography>
                <Typography>
                  <b>Dept:</b> {ele.academic_info?.department}
                </Typography>
                <Typography>
                  <b>CGPA:</b> {ele.academic_info?.cgpa}
                </Typography>

                <Box mt={1}>
                  <Chip
                    label={ele.placement_status}
                    color={
                      ele.placement_status === "Placed" ? "success" : "warning"
                    }
                  />
                </Box>

                <Box mt={2}>
                  <Typography variant="body2">
                    <b>Skills:</b>
                  </Typography>

                  {ele.skills?.programming?.map((skill, i) => (
                    <Chip
                      key={i}
                      label={skill}
                      size="small"
                      sx={{ mr: 1, mt: 1 }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination UI */}
      <Stack spacing={2} alignItems="center" mt={4}>
        <Pagination
          count={Math.ceil(student.length / itemsPerPage)}
          page={page}
          onChange={handleChange}
          renderItem={(item) => (
            <PaginationItem
              slots={{
                previous: ArrowBackIcon,
                next: ArrowForwardIcon,
              }}
              {...item}
            />
          )}
        />
      </Stack>
    </Container>
  );
};

export default Home;
