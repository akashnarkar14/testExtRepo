import React from "react";
import {
  Box,
  TextField,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Grid,
  Button,
} from "@mui/material";
import DropDownMain from "./commonComponent/dropDown";

const SearchContainer = () => {
  return (
    <>
      <Typography
        variant="h3"
        sx={{
          fontFamily: "'Brush Script MT', cursive",
          fontWeight: 400,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mt: 2,
          color: "#0f172a",
        }}
      >
        Task Manager
      </Typography>

      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#C7F3FC",
          display: "flex",
          flexDirection: "column", // 👈 key change
          alignItems: "center",
          pt: 2,
          gap: 2,
        }}
      >
        <Box width={"100%"} justifyItems={"center"}>
          <Card
            variant="outlined"
            sx={{
              p: 2,
              width: { xs: "100%", md: 400 },
              backgroundColor: "#ffffff",
              borderColor: "#e0e0e0",
              boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
              borderRadius: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 1,
                textAlign: "center",
                color: "#1e293b",
              }}
            >
              Task Manager
            </Typography>

            <CardContent>
              <Typography
                variant="subtitle1"
                gutterBottom
                sx={{ color: "#000505ff" }}
              >
                Add Your Task Here:
              </Typography>

              <TextField fullWidth label="Add task" variant="outlined" />
              <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                <Button sx={{ border: "1px solid blue", color: "blue" }}>
                  Add Task
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
        <Box>
          <Card variant="outlined" sx={{ margin: 2, padding: 2 }}>
            <DropDownMain />
          </Card>
        </Box>
      </Box>

      <Box>Made by : @Akash Narkar</Box>
    </>
  );
};

export default SearchContainer;
