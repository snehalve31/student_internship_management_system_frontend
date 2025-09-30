import React, { forwardRef } from "react";
import { Grid } from "@mui/material";
import footerimage from "../imagese/printpara.png";
 
const Footerp = forwardRef((props, ref) => {
  return (
    <div ref={ref}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <img
            src={footerimage}
            alt="Footer Logo"
            style={{
              width: "96%",
              height: "120px",
              marginLeft: "170px",
              marginTop: "10px",
              display: "block",
            }}
            className="footer-logo"
          />
        </Grid>
      </Grid>
    </div>
  );
});
 
Footerp.displayName = "Footerp";
 
export default Footerp;
 