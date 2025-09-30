import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import {
  Menu,
  MenuItem,
  Avatar,
  Divider,
  ListItemIcon,
  IconButton,
  Tooltip,
  Box,
  InputBase,
  Paper,
} from '@mui/material';
import {
  PersonAdd,
  Settings,
  Logout,
} from '@mui/icons-material';

const Header = ({ collapsed, toggleCollapsed }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <header style={{
      backgroundColor: '#3f5efb',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    }}>
      
      {/* Toggle Button */}
      <Tooltip title={collapsed ? 'Expand Menu' : 'Collapse Menu'}>
        <IconButton onClick={toggleCollapsed} sx={{ color: '#fff' }}>
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </IconButton>
      </Tooltip>

      {/* Search Box */}
      <Paper
        component="form"
        sx={{
          display: 'flex',
          alignItems: 'center',
          width: 400,
          borderRadius: 999,
          px: 2,
          py: 0.5,
          backgroundColor: '#f5f6fa',
          boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
        }}
        elevation={0}
      >
        <SearchOutlined sx={{ color: '#888', mr: 1 }} />
        <InputBase
          placeholder="Search something here"
          sx={{
            flex: 1,
            fontSize: 15,
            fontWeight: 500,
            color: '#333',
          }}
        />
      </Paper>

      {/* Profile Avatar & Menu */}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title="Profile Menu">
          <IconButton onClick={handleClick}>
            <Avatar sx={{ bgcolor: '#bbb' }} />
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          PaperProps={{
            elevation: 4,
            sx: {
              mt: 1.5,
              overflow: 'visible',
              filter: 'drop-shadow(0px 4px 12px rgba(0,0,0,0.1))',
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 16,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem>
            <Avatar /> Profile
          </MenuItem>
          <MenuItem>
            <Avatar /> My account
          </MenuItem>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <PersonAdd fontSize="small" />
            </ListItemIcon>
            Add another account
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <Settings fontSize="small" />
            </ListItemIcon>
            Settings
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <Logout fontSize="small" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </header>
  );
};

export default Header;
