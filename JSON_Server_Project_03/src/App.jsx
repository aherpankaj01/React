import React from "react";
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";
import Form from "./Components/Form";
import UpdateTable from "./Components/UpdateTable";
import UserTable from "./Components/UserTable";

const App = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Form />,
    },
    {
      path: "usertable",
      element: <UserTable />,
    },
    {
      path: "updateTable",
      element: <UpdateTable />,
    },
    {
      path: "*",
      element: <h1>Wrong Url...</h1>,
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
