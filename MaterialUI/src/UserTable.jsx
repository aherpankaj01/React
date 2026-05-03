import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { styled } from "@mui/material/styles";
import MuiTable from "@mui/material/Table"; // ✅ renamed
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";

// ✅ Styled Components
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
    fontWeight: "bold",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
}));

// ✅ Main Component
const UserTable = () => {
  const [data, setData] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/user").then((res) => {
      setData(res.data);
    });
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/user/${id}`).then(() => {
      setData(data.filter((item) => item.id !== id));
    });
  };

  const handleUpdate = (user) => {
    nav("/updateTable", { state: user });
  };

  return (
    <>
      {data.length > 0 ? (
        <TableContainer component={Paper}>
          <MuiTable sx={{ minWidth: 600 }}>
            <TableHead>
              <TableRow>
                <StyledTableCell>Name</StyledTableCell>
                <StyledTableCell align="right">Mobile</StyledTableCell>
                <StyledTableCell align="center">Action</StyledTableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data.map((ele) => (
                <StyledTableRow key={ele.id}>
                  <StyledTableCell>{ele.userName}</StyledTableCell>
                  <StyledTableCell align="right">
                    {ele.userMobile}
                  </StyledTableCell>

                  <StyledTableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleUpdate(ele)}
                      sx={{ mr: 1 }}
                    >
                      Update
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => {
                        if (window.confirm("Are you sure?")) {
                          handleDelete(ele.id);
                        }
                      }}
                    >
                      Delete
                    </Button>
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </MuiTable>
        </TableContainer>
      ) : (
        <h1>Table data not found</h1>
      )}
    </>
  );
};

export default UserTable;
