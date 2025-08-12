// src/components/Navbar.js
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
  Box,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { useTheme } from "@mui/material/styles";
import { Link as RouterLink } from "react-router-dom";
import menuData from "./menuData";

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [anchorEl, setAnchorEl] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSubMenuOpen, setDrawerSubMenuOpen] = useState({});

  const handleMenuOpen = (event, index) => {
    setAnchorEl(event.currentTarget);
    setOpenIndex(index);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setOpenIndex(null);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const toggleDrawerSubMenu = (index) => {
    setDrawerSubMenuOpen((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6"
  sx={{ flexGrow: 1, cursor: "pointer" }}
  component={RouterLink}
  to="/"
  style={{ textDecoration: "none", color: "inherit" }}>
            AceTheRound
          </Typography>

          {isMobile ? (
            <>
              <IconButton color="inherit" onClick={toggleDrawer}>
                <MenuIcon />
              </IconButton>
            </>
          ) : (
            <Box sx={{ display: "flex", gap: 2 }}>
              {menuData.map((item, index) => (
                <Box key={index}>
                  {item.subItems ? (
                    <>
                      <Button
                        color="inherit"
                        onClick={(e) => handleMenuOpen(e, index)}
                      >
                        {item.title}
                      </Button>
                      <Menu
                        anchorEl={anchorEl}
                        open={openIndex === index}
                        onClose={handleMenuClose}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "left",
                        }}
                        transformOrigin={{
                          vertical: "top",
                          horizontal: "left",
                        }}
                      >
                        {item.subItems.map((sub, subIndex) => (
                          <MenuItem
                            key={subIndex}
                            component={RouterLink}
                            to={sub.path}
                            onClick={handleMenuClose}
                          >
                            {sub.title}
                          </MenuItem>
                        ))}
                      </Menu>
                    </>
                  ) : (
                    <Button
                      color="inherit"
                      component={RouterLink}
                      to={item.path}
                    >
                      {item.title}
                    </Button>
                  )}
                </Box>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer}>
        <Box sx={{ width: 250, mt: 2 }} role="presentation">
          <List>
            {menuData.map((item, index) => (
              <React.Fragment key={index}>
                {item.subItems ? (
                  <>
                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() => toggleDrawerSubMenu(index)}
                      >
                        <ListItemText primary={item.title} />
                        {drawerSubMenuOpen[index] ? (
                          <ExpandLess />
                        ) : (
                          <ExpandMore />
                        )}
                      </ListItemButton>
                    </ListItem>
                    <Collapse
                      in={drawerSubMenuOpen[index]}
                      timeout="auto"
                      unmountOnExit
                    >
                      <List component="div" disablePadding>
                        {item.subItems.map((sub, subIndex) => (
                          <ListItemButton
                            key={subIndex}
                            component={RouterLink}
                            to={sub.path}
                            sx={{ pl: 4 }}
                            onClick={toggleDrawer}
                          >
                            <ListItemText primary={sub.title} />
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  </>
                ) : (
                  <ListItem disablePadding>
                    <ListItemButton
                      component={RouterLink}
                      to={item.path}
                      onClick={toggleDrawer}
                    >
                      <ListItemText primary={item.title} />
                    </ListItemButton>
                  </ListItem>
                )}
              </React.Fragment>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

