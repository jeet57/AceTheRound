import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { useProgressRoute } from "./progressRoute";

// Drop-in replacement for react-router's Link that lets the current page
// run a guard (e.g. confirm unsaved editor changes) before navigating.
const AppLink = ({ to, children, onClick, ...rest }) => {
  const { confirmIfEditing } = useProgressRoute();

  return (
    <RouterLink
      to={to}
      {...rest}
      onClick={(e) => {
        if (confirmIfEditing && !confirmIfEditing()) {
          e.preventDefault();
          return;
        }
        if (onClick) onClick(e);
      }}
    >
      {children}
    </RouterLink>
  );
};

export default AppLink;
