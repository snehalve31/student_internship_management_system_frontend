import React, { forwardRef } from "react";
import { Grid } from "@mui/material";
import image from "../imagese/logopaintc.png";
 
const Headerprint = forwardRef((props, ref) => {
  return (
    <div ref={ref}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12} md={8}>
          <img
            src={image}
            alt="Header Logo"
            style={{
              width: "70%",
              height: "120px",
              marginLeft: "170px",
              // marginBottom:'-5%',
              display: "block",
            }}
            className="header-logo"
          />
        </Grid>
      </Grid>
    </div>
  );
});
 
Headerprint.displayName = "Headerprint";
 
export default Headerprint;