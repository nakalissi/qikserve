import React from "react";
import IconButton from "@mui/material/IconButton";
import { Cancel } from "@mui/icons-material";

const SearchField: React.FC<{
  handleClose: (event: React.MouseEvent<HTMLButtonElement>) => void;
}> = ({ handleClose }) => {
  return (
    <IconButton
      aria-label="close"
      onClick={(event) => handleClose(event)}
      sx={() => ({
        position: "absolute",
        right: 8,
        top: 8,
        color: "background.default",
      })}
    >
      <Cancel />
    </IconButton>
  );
};

export default SearchField;
