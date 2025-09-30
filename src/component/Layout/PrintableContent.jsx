import React from "react";
import PrintForm from "../component/Layout/Printform";
import Headerprint from "../component/Layout/Headerprint";
import Footerp from "../component/Layout/Footerp";
import { Container } from "@mui/material";
 
const PrintableContent = React.forwardRef((props, ref) => {
    return (
        <div ref={ref}>
            <Headerprint />
            <Container>
                <PrintForm />
            </Container>
            <Footerp />
        </div>
    );
});
 
PrintableContent.displayName = "PrintableContent";
 
export default PrintableContent;