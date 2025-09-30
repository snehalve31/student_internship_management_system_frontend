import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  TextField,
  Grid,
  // Autocomplete,
  // Modal,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  // responsiveFontSizes,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  FormControlLabel, Checkbox
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Col, Row } from "antd";
import SaveIcon from "@mui/icons-material/Save";
import DescriptionIcon from "@mui/icons-material/Description";
import axios from "axios";
// import "../../FormComman.css";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
// import AlertIN from "../../../components/Alert-in/index";
import CircularProgress from "@mui/material/CircularProgress";
// import { URL } from "../../../config";

const RoleMasterForm = () => {

  const { roleId } = useParams();
  // const [showAlert, setShowAlert] = useState(false);
  // const [showAlertUpdate, setShowAlertUpdate] = useState(false);
  // const [showAlerterror, setShowAlerterror] = useState(false);
  // const [showAlertfields, setShowAlertfields] = useState(false);
  const [menuData, setMenuData] = useState([]);
  const [list, setList] = useState([]);
  const [roleMenuMappings, setRoleMenuMappings] = useState([]);
  const [deletedMappingIds, setDeletedMappingIds] = useState([]);

  const [regData, setRegData] = useState({
    roleName: "",
    isActive: true,
    isDeactive: false,
    selectedMenuId: '',
    lastChanged: new Date().toISOString(),
  });
  const [isLoading, setLoading] = useState(false);
  //console.log(parameterId);
  const isEditing = !!roleId;
  // Agar roleId hai to isEditing true hoga, warna false.
  //======================= || Data Fetch/Get Start || =================================
useEffect(() => {
    fetchMenuData();
    if (isEditing) {
      const fetchMember = async () => {
        try {  
          const roleresponse = await axios.get(`http://localhost:3003/role-masters/${roleId}`);
          const fetchedData = roleresponse.data;
          console.log(fetchedData)           
          setRegData({
            ...fetchedData,
            selectedMenuId: "", // Ensure clean select box
          });

          const menuresponse = await axios.get(`http://localhost:3003/rolemenu-masters`, {
            params: {
              filter: JSON.stringify({ where: { fkroleId: roleId } })
            }
          });
          console.log(menuresponse.data);
          setRoleMenuMappings(menuresponse.data || []);

        } catch (error) {
          toast.error("Error fetching Member data.");
        }
      };
      fetchMember();
    }
  }, [isEditing, roleId]);

  useEffect(() => {
    if (isEditing && roleMenuMappings.length > 0 && menuData.length > 0) {
      const menuList = roleMenuMappings.map(mapping => {
        const menu = menuData.find(m => m.menuid === mapping.fkmenuid);
        return menu ? {
          menuId: menu.menuid,
          menuName: menu.menuname,
          // Add mapping ID for deletion later
          mappingId: mapping.rolemuneId
        } : null;
      }).filter(Boolean);

      setList(menuList);
    }
  }, [roleMenuMappings, menuData, isEditing]);


  useEffect(() => {
    if (!isEditing) {
      setRegData({
        roleName: "",
        isActive: true,
        isDeactive: false,
        selectedMenuId: "",
        lastChanged: new Date().toISOString(),
      });
      setList([]);
      setRoleMenuMappings([]);
    }
  }, [isEditing]);

  const fetchMenuData = async () => {
    const response = await axios.get(`http://localhost:3003/menumasters`)
    console.log(response.data);
    setMenuData(response.data)
  }
  //======================= || Data Fetch/Get END || =================================

  //======================= || Data Post/Put Start || =================================

  const handleMenuChange = (e) => {
    const selectedId = Number(e.target.value);
    setRegData(prev => ({ ...prev, selectedMenuId: selectedId }));
  };

  const handleIsActiveChange = (e) => {
    setRegData(prev => ({
      ...prev,
      isActive: e.target.checked,
      isDeactive: !e.target.checked, // optional toggle behavior
    }));
  };

  const handleIsDeactiveChange = (e) => {
    setRegData(prev => ({
      ...prev,
      isDeactive: e.target.checked,
      isActive: !e.target.checked, // optional toggle behavior
    }));
  };

  const addtoList = () => {
    if (regData.selectedMenuId) {
      if (list.some(item => item.menuId === regData.selectedMenuId)) {
        toast.error("Menu already added");
        return;
      }

      const selectedMenu = menuData.find(menu => menu.menuid === regData.selectedMenuId);

      if (selectedMenu) {
        setList(prev => [
          ...prev,
          {
            menuId: selectedMenu.menuid,
            menuName: selectedMenu.menuname,
            // New items won't have mappingId initially
            mappingId: null
          }
        ]);

        setRegData(prev => ({ ...prev, selectedMenuId: "" }));
      }
    }
  };

  // Function to remove menu from list
 const removeFromList = (index) => {
  const itemToRemove = list[index];

  // If it's an existing mapping, track for deletion
  if (itemToRemove.mappingId) {
    setDeletedMappingIds(prev => [...prev, itemToRemove.mappingId]);
  }

  // Remove from visible list
  setList(prev => prev.filter((_, i) => i !== index));
};



  const handleSave = async () => {
    try {
      setLoading(true);

      if (!regData.roleName) {
        toast.error("Please fill out all required fields.");
        setLoading(false);
        return;
      }

      if (isEditing) {
        // 1. Update the role
        await axios.patch(`http://localhost:3003/role-masters/${roleId}`, {
          roleName: regData.roleName,
          isActive: regData.isActive ? 1 : 0,
          lastChanged: new Date().toISOString(),
        });

        // 2. Delete removed mappings
      const deletePromises = deletedMappingIds.map(id =>
  axios.delete(`http://localhost:3003/rolemenu-masters/${id}`)
);
        await Promise.all(deletePromises);

        // 3. Add new mappings
        const addPromises = list
          .filter(item => !item.mappingId)
          .map(item =>
            axios.post(`http://localhost:3003/rolemenu-masters`, {
              fkroleId: Number(roleId),
              fkmenuid: item.menuId,
              lastChanged: new Date().toISOString()
            })
          );
        await Promise.all(addPromises);

        toast.success("Role updated successfully!");

        // ✅ Fetch updated list
        const menuResponse = await axios.get(`http://localhost:3003/menumasters`);
        const mappingResponse = await axios.get(`http://localhost:3003/rolemenu-masters`, {
          params: {
            filter: JSON.stringify({ where: { fkroleId: roleId } })
          }
        });

        const updatedMenuData = menuResponse.data || [];
        const updatedMappings = mappingResponse.data || [];

        const updatedList = updatedMappings.map(mapping => {
          const menu = updatedMenuData.find(m => m.menuid === mapping.fkmenuid);
          return menu ? {
            menuId: menu.menuid,
            menuName: menu.menuname,
            mappingId: mapping.rolemuneId
          } : null;
        }).filter(Boolean);

        setList(updatedList);
        setRoleMenuMappings(updatedMappings); // ✅ refresh original reference
      }

      else {
        const rolePayload = {
          roleName: regData.roleName,
          is_active: regData.isActive ? 1 : 0,
          lastChanged: new Date().toISOString()
        };

        // 1. Create role
        const roleRes = await axios.post(`http://localhost:3003/role-masters`, rolePayload);
        const roleId = roleRes.data?.roleId || roleRes.data?.reoleid; // Adjust key based on your backend response

        if (!roleId) {
          throw new Error("Role ID not returned from server.");
        }

        // 2. Post role-menu mappings
        const roleMenuPromises = list.map((item) =>
          axios.post(`http://localhost:3003y
            
            /rolemenu-masters`, {
            fkroleId: roleId,
            fkmenuid: item.menuId,
            lastChanged: new Date().toISOString()
          })
        );

        await Promise.all(roleMenuPromises);

        toast.success("Role and menu mappings saved successfully!");
      }

      // Clear form
      setRegData({
        roleName: "",
        isActive: true,
        isDeactive: false,
        selectedMenuId: "",
        lastChanged: new Date().toISOString(),
      });

      setList([]);
setDeletedMappingIds([]);

      setTimeout(() => {
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error("Error saving:", error);
      toast.error("Error saving role or menu mappings. Please try again.");
      setLoading(false);
    }
  };

  //======================= || Data Post/Put End || =================================

  //======================= || Input OnChange Start || =================================
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "reg_mob" && !/^\d*$/.test(value)) {
      return;
    }

    setRegData({ ...regData, [name]: value });
  };

  //======================= || Input OnChange End || =================================

  //======================= || navigate to Table Start || =================================
  const navigate = useNavigate();
  const handleDescription = () => {
    navigate("/parametermasterfrom");
  };
  //======================= || navigate to Table End || =================================

  return (
    <Container fluid className="mainpaper myForm mt-3 my-5">
      <Paper
        elevation={7}
        style={{ padding: "12px 0", borderRadius: 12 }}
        className="RegPaper"
      >
        {/* <Typography
          variant={isSmallScreen ? "h6" : "h5"}
          className="text-center fw-bold"
        >
          {isEditing ? "Unit Information Updation" : "Unit Information"}
        </Typography> */}

        {/* bg Blue in title */}
        <Grid xs={20} sm={20} md={20} className="head-bg">
          <h4 className="heading head">
            {/* {isEditing ? "Unit Information " : "Unit Information"} */}
            Role master From
          </h4>
        </Grid>
        <Divider
          sx={{ borderWidth: 1, borderColor: "black", margin: "10px 0" }}
        />
        <Box
          component="form"
          sx={{
            "& .MuiTextField-root": { m: "0.1rem", width: "35ch" },
            "& .MuiInputBase-root": { height: 45 },
            "& .MuiFormLabel-root": {
              color: "#003590",
              fontWeight: "600",
              fontSize: 19,
              backgroundColor: "#fff",
              paddingRight: 1,
            },
            "& .MuiTypography-root": {
              fontSize: 12,
            },
            padding: 4,
          }}
          noValidate
          autoComplete="off"
        >
          <Row gutter={[32, 32]}>
            <Col xl={12} md={12} sm={24} xs={24}>
              <TextField
                label="Role Name"
                required
                InputLabelProps={{ shrink: true }}
                style={{ width: "100%" }}
                // placeholder="Enter Unit Name"
                value={regData.roleName}
                onChange={handleInputChange}
                name="roleName"
              />
            </Col>

          </Row>
          <Row gutter={[32, 32]} style={{ marginTop: '10px' }}>
            <Col xl={12} md={12} sm={24} xs={24}>
              <FormControl fullWidth size="small" variant="outlined">
                <InputLabel shrink>Select Menu Name *</InputLabel>
                <Select
                  value={regData.selectedMenuId || ""} // Use consistent property name
                  onChange={handleMenuChange}
                  displayEmpty
                  label="Select Menu Name"
                  size="small"
                >
                  <MenuItem value="" disabled>Select Menu</MenuItem>
                  {menuData.map((menu) => (
                    <MenuItem key={menu.menuid} value={menu.menuid}>
                      {menu.menuname}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>


            </Col>
            <Col xl={12} md={12} sm={24} xs={24}>
              <Button
                style={{ width: '30%', marginLeft: '5px' }}
                variant="outlined"
                sx={{
                  color: "#003590",
                  borderColor: "#003590",
                  textTransform: "none",
                  '&:hover': { backgroundColor: "#e3f2fd", borderColor: "#003590" },
                }}
                onClick={addtoList}
              >
                ADD TO LIST
              </Button>                        </Col>
          </Row>
          <Row gutter={[32, 32]}>
            <Col xl={4} md={4} sm={12} xs={32}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={regData.isActive}
                    onChange={handleIsActiveChange}
                  />
                }
                label="IsActive *"
                sx={{
                  color: "#003590",
                  fontWeight: 300,
                }}
              />
            </Col>
            <Col xl={4} md={4} sm={12} xs={32}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={regData.isDeactive}
                    onChange={handleIsDeactiveChange}
                  />
                }
                label="IsDeative *"
                sx={{
                  color: "#003590",
                  fontWeight: 300,
                }}
              />
            </Col>
          </Row>
          <Row gutter={[32, 32]} style={{ marginTop: '10px' }}>
            {list.length === 0 ? (
              <TableContainer component={Paper} sx={{ maxHeight: 300 }}>
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Sr No</TableCell>
                      <TableCell>Menu Name</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <Typography variant="body2" color="textSecondary">
                      No menus added yet.
                    </Typography>
                  </TableBody>
                </Table>
              </TableContainer>

            ) : (
              <TableContainer component={Paper} sx={{ maxHeight: 300 }}>
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Sr No</TableCell>
                      <TableCell>Menu Name</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {list.map((item, index) => (
                      <TableRow key={item.menuId}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{item.menuName}</TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            onClick={() => removeFromList(index)}
                          >
                            Remove
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Row>
        </Box>
        <Stack
          direction="row"
          spacing={2}
          padding="14px 20px"
          justifyContent="end"
        >
          <Button
            variant={isLoading ? "outlined" : "contained"}
            size="medium"
            startIcon={
              isLoading ? (
                <CircularProgress size={20} />
              ) : (
                <SaveIcon fontSize="small" />
              )
            }
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? (
              <span style={{ color: "#1976d2" }}>
                {isEditing ? "Updating..." : "Saving..."}
                <span className="spinner"></span>
              </span>
            ) : (
              isEditing ? "Update" : "Save"
            )}
          </Button>
          <Button
            variant="contained"
            size="medium"
            color="success"
            startIcon={<DescriptionIcon fontSize="small" />}
            onClick={handleDescription}
          >
            Details
          </Button>
          {/* <AlertIN
            show={showAlert}
            message="Data saved successfully!"
            icon="success"
          />
          <AlertIN
            show={showAlertUpdate}
            message="Updated Successfully!"
            icon="success"
          />
          <AlertIN
            show={showAlerterror}
            message="Error saving registration data."
            icon="error"
          />
          <AlertIN
            show={showAlertfields}
            message="Please fill out all required fields."
            icon="error"
          /> */}
        </Stack>
      </Paper>
    </Container>
  );
};




export default RoleMasterForm