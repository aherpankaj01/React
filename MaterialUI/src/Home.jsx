import { Button, Card, CardMedia } from "@mui/material";
import React from "react";

const Home = () => {
  return (
    <>
      <Card sx={{ maxWidth: 800 }}>
        <CardMedia
          sx={{ height: 1000 }}
          image="/static/images/cards/contemplative-reptile.jpg"
          title="green iguana"
        />
      </Card>
    </>
  );
};

export default Home;
